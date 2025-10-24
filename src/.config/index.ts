import { Secret } from "jsonwebtoken";
import { getEnvVariable, getEnvNumber } from "../common/utils";
import { logger } from "../common/logger";
import { Redis } from "ioredis";
interface Config {
  nodeEnv: string;
  port: number;
  clientUrl: string;
  databaseUrl: string;
  rateLimitWindowMs: number;
  rateLimitMax: number;
  accessTokenSecretKey: Secret;
  accessTokenExpiry: string;
  refreshTokenSecretKey: Secret;
  refreshTokenExpiry: string;
  jwtSecretKey: Secret;
  cookieMaxAge: number;
  recoveryTokenExpiry: string;
  verificationTokenExpiry: string;
  sendGridApiKey: string;
  emailSender: string;
  redisHost: string;
  redisPort: number;
  emailHost: string;
  emailPort: number;
  emailUsername: string;
  emailPassword: string;
  redisExpiry: number;
}

// Define the configuration object
export const config: Config = {
  nodeEnv: getEnvVariable("NODE_ENV"),
  port: getEnvNumber("PORT"),
  databaseUrl: getEnvVariable("DATABASE_URL"),
  rateLimitWindowMs: getEnvNumber("RATE_LIMIT_WINDOW_MS"),
  rateLimitMax: getEnvNumber("RATE_LIMIT_MAX"),
  accessTokenSecretKey: getEnvVariable("ACCESS_TOKEN_SECRET_KEY") as Secret,
  accessTokenExpiry: getEnvVariable("ACCESS_TOKEN_EXPIRY"),
  refreshTokenSecretKey: getEnvVariable("REFRESH_TOKEN_SECRET_KEY") as Secret,
  refreshTokenExpiry: getEnvVariable("REFRESH_TOKEN_EXPIRY"),
  jwtSecretKey: getEnvVariable("JWT_SECRET_KEY") as Secret,
  cookieMaxAge: getEnvNumber("COOKIE_MAX_AGE"),
  recoveryTokenExpiry: getEnvVariable("RECOVERY_TOKEN_EXPIRY"),
  verificationTokenExpiry: getEnvVariable("VERIFICATION_TOKEN_EXPIRY"),
  sendGridApiKey: getEnvVariable("SEND_GRID_API_KEY"),
  emailSender: getEnvVariable("EMAIL_SENDER"),
  redisHost: getEnvVariable("REDIS_HOST"),
  redisPort: getEnvNumber("REDIS_PORT"),
  emailHost: getEnvVariable("EMAIL_HOST"),
  emailPort: getEnvNumber("EMAIL_PORT"),
  emailUsername: getEnvVariable("EMAIL_USERNAME"),
  emailPassword: getEnvVariable("EMAIL_PASSWORD"),
  redisExpiry: getEnvNumber("REDIS_EXPIRY"),
  clientUrl: getEnvVariable("CLIENT_URL"),
};

export const redisClient = new Redis({
  host: config.redisHost,
  port: config.redisPort,
});

redisClient.on("connect", () => {
  logger.info("Connected to Redis");
});

redisClient.on("error", (err: Error) => {
  logger.info("Redis connection error:", err);
});
