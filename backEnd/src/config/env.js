import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: process.env.PORT || 3001,
  dbHost: process.env.DB_HOST || 'localhost',
  dbUser: process.env.DB_USER || 'root',
  dbPassword: process.env.DB_PASSWORD || '',
  dbName: process.env.DB_NAME || 'portfolio_db',
  dbPort: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  allowedOrigins: (process.env.ALLOWED_ORIGINS || '').split(',').filter(Boolean)
};
