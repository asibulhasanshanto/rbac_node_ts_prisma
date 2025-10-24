import { Server } from "http";
import { logger } from "../logger";

export const handledGracefulShutdown = async (
  server: Server
): Promise<void> => {
  const shutdown = async (server: Server): Promise<void> => {
    try {
      logger.info("Shutting down server...");
      server.close(async () => {
        logger.info("Server is closed.");

        process.exit(0);
      });
    } catch (err) {
      logger.error("Error occurred during shutdown:", err);
      process.exit(1);
    }
  };

  process.on("uncaughtException", async (err) => {
    logger.error("Uncaught exception occurred:", err);
    await shutdown(server);
  });

  process.on("unhandledRejection", async (err) => {
    logger.error("Unhandled rejection occurred:", err);
    await shutdown(server);
  });

  process.on("SIGINT", async () => {
    logger.info("SIGINT signal received.");
    await shutdown(server);
  });

  process.on("SIGTERM", async () => {
    logger.info("SIGTERM signal received.");
    await shutdown(server);
  });
};
