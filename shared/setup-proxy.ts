import { ProxyAgent, setGlobalDispatcher } from 'undici';

/**
 * Configure undici proxy for better DNS handling in containerized environments
 * Call this once at the start of your application
 */
export function setupProxy(proxyUrl: string = 'http://host.containers.internal:9000') {
  const dispatcher = new ProxyAgent({
    uri: proxyUrl,
    requestTls: {
      rejectUnauthorized: true, // Allow self-signed certificates
    },
  });

  setGlobalDispatcher(dispatcher);
}
