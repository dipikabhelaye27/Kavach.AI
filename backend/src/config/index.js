import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 5001,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  verifyUrlBase: process.env.VERIFY_URL_BASE || 'https://kavach.foodpack.gov.in/verify'
};

