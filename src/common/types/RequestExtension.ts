import { Request } from "express";

export interface RequestUserPayload {
  id: number;
  email: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: RequestUserPayload;
    }
  }
}
