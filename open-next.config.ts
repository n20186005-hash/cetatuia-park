import {defineCloudflareConfig} from '@opennextjs/cloudflare';

// Workers Builds runs npm run build before Wrangler delegates to OpenNext deploy.
export default {
  ...defineCloudflareConfig(),
  buildCommand: 'npm run build:next',
};
