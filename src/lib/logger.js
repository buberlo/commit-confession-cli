'use strict';

const { inspect } = require('util');

const isTTY = Boolean(process.stdout.isTTY || process.stderr.isTTY);

function envFlag(value) {
  return value !== undefined && value !== 'false' && value !== '0';
}

const noColor = envFlag(process.env.NO_COLOR);
const forceColor = envFlag(process.env.FORCE_COLOR);
const quiet = envFlag(process.env.QUIET);

let colorsEnabled = forceColor ? true : !noColor && isTTY;
let debugEnabled = (() => {
  const debug = process.env.DEBUG;
  if (!debug) return false;
  if (debug === 'true' || debug === '1') return true;
  return debug
    .split(',')
    .map((part) => part.trim())
    .some((part) => part === '*' || part === 'commit-confession');
})();

const ansi = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m'
};

function paint(text, color) {
  const code = ansi[color] || '';
  if (!colorsEnabled) return String(text);
  return `${code}${text}${ansi.reset}`;
}

function prefix(symbol, label, color) {
  return paint(`${symbol} ${label}`, color);
}

function format(args) {
  return args
    .map((arg) => {
      if (typeof arg === 'string') return arg;
      if (arg instanceof Error) return arg.stack || arg.message;
      if (arg !== null && typeof arg === 'object') {
        return inspect(arg, { depth: 3, colors: colorsEnabled });
      }
      return String(arg);
    })
    .join(' ');
}

function write(stream, message) {
  stream.write(`${message}\n`);
}

function shouldPrint() {
  return !quiet;
}

function info(...args) {
  if (!shouldPrint()) return;
  write(process.stdout, `${prefix('ℹ', 'info', 'blue')} ${format(args)}`);
}

function success(...args) {
  if (!shouldPrint()) return;
  write(process.stdout, `${prefix('✔', 'ok', 'green')} ${format(args)}`);
}

function warn(...args) {
  if (!shouldPrint()) return;
  write(process.stdout, `${prefix('⚠', 'warn', 'yellow')} ${format(args)}`);
}

function error(...args) {
  if (!shouldPrint()) return;
  write(process.stderr, `${prefix('✖', 'error', 'red')} ${format(args)}`);
}

function debug(...args) {
  if (!debugEnabled || !shouldPrint()) return;
  write(process.stderr, `${prefix('·', 'debug', 'gray')} ${format(args)}`);
}

function plain(...args) {
  if (!shouldPrint()) return;
  write(process.stdout, format(args));
}

function section(title) {
  if (!shouldPrint()) return;
  write(process.stdout, '');
  write(process.stdout, paint(String(title), 'bold'));
}

function setColors(enabled) {
  colorsEnabled = Boolean(enabled);
}

function setDebug(enabled) {
  debugEnabled = Boolean(enabled);
}

function setQuiet(enabled) {
  quiet = Boolean(enabled);
}

function isColorEnabled() {
  return colorsEnabled;
}

module.exports = {
  info,
  success,
  warn,
  error,
  debug,
  plain,
  section,
  log: info,
  setColors,
  setDebug,
  setQuiet,
  isColorEnabled
};