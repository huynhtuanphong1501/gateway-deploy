import 'dotenv/config';
export const DATABASE_URL = process.env.DATABASE_URL;
export const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

export const JWT_REFRESH_SECRET_KEY = process.env.JWT_REFRESH_SECRET;

export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
export const GOOGLE_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;

export const REDIS_URL = process.env.REDIS_URL;

export const ELASTIC_NODE = process.env.ELASTICSEARCH_NODE;
export const ELASTIC_USERNAME = process.env.ELASTIC_USERNAME;
export const ELASTIC_PASSWORD = process.env.ELASTIC_PASSWORD;

export const PORT = process.env.PORT;

export const RABBITMQ_URL = process.env.RABBITMQ_URL;

console.log(
  '\n',
  {
    PORT: PORT,
    DATABASE_URL: DATABASE_URL,
    ACCESS_TOKEN_SECRET: JWT_SECRET_KEY,
    REFRESS_TOKEN_SECRET: JWT_REFRESH_SECRET_KEY,
    GOOGLE_CLIENT_ID: GOOGLE_CLIENT_ID,
    REDIS_URL: REDIS_URL,
    ELASTIC_NODE: ELASTIC_NODE,
    ELASTIC_USERNAME: ELASTIC_USERNAME,
    ELASTIC_PASSWORD: ELASTIC_PASSWORD,
    RABBITMQ_URL: RABBITMQ_URL
  },
  '\n',
);
