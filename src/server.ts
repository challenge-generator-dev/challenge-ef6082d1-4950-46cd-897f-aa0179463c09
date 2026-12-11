import { createServer } from 'node:http';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { createApp } from './app';

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

export interface HttpServerOptions {
  port?: number;
  host?: string;
}

function assertValidPort(port: number): void {
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError(
      `PORT must be an integer between 0 and 65535; received "${port}"`,
    );
  }
}

export function resolvePort(
  rawValue: string | undefined = process.env.PORT,
): number {
  if (rawValue === undefined || rawValue.trim().length === 0) {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue.trim());
  assertValidPort(port);
  return port;
}

function resolveHost(rawHost: string | undefined): string {
  const normalizedHost = rawHost?.trim();
  return normalizedHost !== undefined && normalizedHost.length > 0
    ? normalizedHost
    : DEFAULT_HOST;
}

function formatHostForUrl(host: string): string {
  return host.includes(':') && !host.startsWith('[') ? `[${host}]` : host;
}

export function createHttpServer(): Server {
  return createServer(createApp());
}

export function startServer(options: HttpServerOptions = {}): Server {
  const port = options.port ?? resolvePort();
  assertValidPort(port);

  const host = resolveHost(options.host ?? process.env.HOST);
  const server = createHttpServer();

  server.listen(port, host, () => {
    const address = server.address();
    const listeningPort =
      address !== null && typeof address === 'object'
        ? (address as AddressInfo).port
        : port;

    console.log(
      `[server] Product catalog API listening on http://${formatHostForUrl(host)}:${listeningPort}`,
    );
  });

  return server;
}

export default startServer;