import { Request, Response, NextFunction } from "express";
import { ApiError } from "./api-error";
import { ReasonPhrases } from "http-status-codes";

export const catchAsync = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

