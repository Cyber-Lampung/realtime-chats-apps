import type { Request, Response, NextFunction } from "express";

export type APIResponse = {
  statusCode: number;
  success: boolean;
  message: string;
  data?: object;
};

export type asyncHandler = {
  req: Request;
  res: Response;
  next: NextFunction;
};
