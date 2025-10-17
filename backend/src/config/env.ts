import { config as dotenvConfig } from 'dotenv';

// Carregar variáveis de ambiente
dotenvConfig();

interface Config {
  port: number;
  nodeEnv: string;
  databaseUrl: string;
  oauthServerUrl: string;
  jwtSecret: string;
  cdnBaseUrl: string;
}

function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key] || defaultValue;
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const config: Config = {
  port: parseInt(getEnv('PORT', '3000'), 10),
  nodeEnv: getEnv('NODE_ENV', 'development'),
  databaseUrl: getEnv('DATABASE_URL'),
  oauthServerUrl: getEnv('OAUTH_SERVER_URL'),
  jwtSecret: getEnv('JWT_SECRET'),
  cdnBaseUrl: getEnv('CDN_BASE_URL'),
};

// Validar configurações no startup
export function validateConfig() {
  console.log('✅ Environment variables loaded:');
  console.log(`   - NODE_ENV: ${config.nodeEnv}`);
  console.log(`   - PORT: ${config.port}`);
  console.log(`   - OAUTH_SERVER_URL: ${config.oauthServerUrl}`);
  console.log(`   - CDN_BASE_URL: ${config.cdnBaseUrl}`);
  console.log(`   - DATABASE_URL: ${config.databaseUrl ? '✓ Set' : '✗ Missing'}`);
  console.log(`   - JWT_SECRET: ${config.jwtSecret ? '✓ Set' : '✗ Missing'}`);
}

