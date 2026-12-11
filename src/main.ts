import { startServer } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

const server = startServer();
let shuttingDown = false;

function shutdown(signal: NodeJS.Signals): void {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  console.log(`[server] Received ${signal}; closing the HTTP server`);

  const forcedExit = setTimeout(() => {
    console.error('[server] Graceful shutdown timed out');
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS);

  forcedExit.unref();

  server.close((error?: Error) => {
    clearTimeout(forcedExit);

    if (error !== undefined) {
      console.error(
        `[server] Error while closing the HTTP server: ${error.message}`,
      );
      process.exitCode = 1;
      return;
    }

    console.log('[server] HTTP server closed');
    process.exitCode = 0;
  });
}

process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));