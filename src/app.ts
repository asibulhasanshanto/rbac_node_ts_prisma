import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";

import { globalRateLimiter } from "./common/middlewares";
import { globalErrorHandler } from "./common/errors";
import { NotFoundException } from "./common/errors/api-error";
import { setupApiRoutes } from "./routes/api.routes";
import { config } from "./.config";
export const app = express();

const corsOptions = {
  origin: [config.clientUrl],
  credentials: true,
};

// Trust proxy
app.set("trust proxy", 1);

// Enable CORS request
app.use(cors(corsOptions));

// Set security HTTP headers
app.use(helmet());

// Development Logging
if (config.nodeEnv === "development") {
  app.use(morgan("dev"));
}

// Limit request with same API
app.use("/api/v1/auth", globalRateLimiter);

// Body parser, reading data from body
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Serve cookie in request object
app.use(cookieParser());

// Setup API routes
setupApiRoutes(app);

// Global error handler - catch all unmatched routes
app.use((req, res, next) => {
  next(
    new NotFoundException(
      `Can't find ${req.method} ${req.originalUrl} on this server.`
    )
  );
});

app.use(globalErrorHandler);
