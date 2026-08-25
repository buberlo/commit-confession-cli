#!/usr/bin/env node
/**
 * Commit Confession CLI entry point.
 *
 * This file is intentionally small: it loads the command interface from
 * src/cli.js and forwards process.argv. Dynamic import keeps the bin
 * compatible with both CommonJS and ESM package configurations.
 */

process.title = 'commit-confession';

const verbose =
  process.argv.includes('--verbose') || Boolean(process.env.COMMIT_CONFESS_DEBUG);

function fail(error) {
  const exitCode =
    error && typeof error.exitCode === 'number' ? error.exitCode : 1;
  const message = error && error.message ? error.message : String(error);

  console.error(`commit-confession: ${message}`);

  if (verbose && error && error.stack) {
    console.error(error.stack);
  }

  process.exitCode = exitCode;
}

process.on('unhandledRejection', fail);

import('../src/cli.js')
  .then(async (mod) => {
    const runCli =
      mod.runCli || (mod.default && mod.default.runCli) || mod.default;

    if (typeof runCli !== 'function') {
      throw new Error('src/cli.js must export a runCli(argv) function');
    }

    const result = await runCli(process.argv);

    if (typeof result === 'number') {
      process.exitCode = result;
    }
  })
  .catch(f