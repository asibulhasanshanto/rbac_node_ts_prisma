import express, { Express } from "express";

const router = express.Router();

const getApiRoutes = () => {
  return router.use("/", (req, res, next) => {
    res.status(200).json({
      success: true,
      message: "API is running",
    });
  });
};

export const setupApiRoutes = (app: Express) => {
  app.use("/api", getApiRoutes());
};
