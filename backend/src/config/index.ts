import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  hnApiBaseUrl: process.env.HN_API_BASE_URL || 'https://hacker-news.firebaseio.com/v0',
  cacheTtlSeconds: parseInt(process.env.CACHE_TTL_SECONDS || '300', 10),
  corsOrigin: (process.env.CORS_ORIGIN || 'http://localhost:4200,http://localhost:5173').split(','),
};
