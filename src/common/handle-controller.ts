import { Request, Response, NextFunction } from "express";
import { catchAsync } from "./errors/catch-async";

export interface ControllerParams {
  req: Request;
  res: Response;
  next: NextFunction;
}

export const handleController = (
  fn: (params: ControllerParams) => Promise<any>
) => {
  return catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const result = await fn({ req, res, next });

    if (result && result.statusCode) {
      // Handle ApiResponse
      if (result.cookies) {
        result.cookies.forEach((cookie: { name: string; value: string }) => {
          res.cookie(cookie.name, cookie.value, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
          });
        });
      }

      if (result.clearCookie) {
        result.clearCookie.forEach((cookieName: string) => {
          res.clearCookie(cookieName);
        });
      }

      res.status(result.statusCode).json({
        success: true,
        message: result.message,
        ...result,
      });
    } else {
      // Handle direct data response
      res.json({
        success: true,
        data: result,
      });
    }
  });
};
