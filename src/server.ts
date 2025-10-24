import dotenv from "dotenv";
dotenv.config();

import { logger } from "./common/logger";
import { handledGracefulShutdown } from "./common/errors";
import { config } from "./.config";
import { app } from "./app";

const bootstrap = async () => {
  try {
    const PORT = config.port || 4000;
    const server = app.listen(PORT, () => {
      logger.info(
        `API is listening in [${config.nodeEnv}]. port ${PORT}, pid ${process.pid}`
      );
    });
    // Handle graceful shutdown
    handledGracefulShutdown(server);
  } catch (err) {
    console.error("Error in bootstrap:", err);
    logger.error(err);
  }
};

bootstrap();
