import { config } from 'dotenv';
config();

export const { DATABASE_URL, DIRECT_URL, PORT, JWT_SECRET } = process.env;
