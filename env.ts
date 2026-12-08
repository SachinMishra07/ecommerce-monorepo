export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  storefrontUrl: process.env.STOREFRONT_URL ?? 'http://localhost:3000'
};
