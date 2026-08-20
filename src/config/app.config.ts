import dotenv from "dotenv";

dotenv.config();

interface IConfig {
  port: number;
  appMode: "DEV" | "STAGING" | "PROD";
  mongoUri: string;
  accessTokenSecret: string;
  refreshTokenSecret: string;
  accessTokenTtl: string;
  refreshTokenTtl: string;
}

const config: IConfig = {
  port: parseInt(process.env.PORT || "3000", 10),
  appMode: (process.env.APP_MODE as "DEV" | "STAGING" | "PROD") || "DEV",
  mongoUri:
    process.env[`${process.env.APP_MODE}_MONGO_URI`] ||
    "mongodb://localhost:27017/chk-in",
  accessTokenSecret:
    process.env.ACCESS_TOKEN_SECRET || "default_access_token_secret",
  refreshTokenSecret:
    process.env.REFRESH_TOKEN_SECRET || "default_refresh_token_secret",
  accessTokenTtl: process.env.ACCESS_TOKEN_TTL || "15m",
  refreshTokenTtl: process.env.REFRESH_TOKEN_TTL || "7d",
};

export default config;
