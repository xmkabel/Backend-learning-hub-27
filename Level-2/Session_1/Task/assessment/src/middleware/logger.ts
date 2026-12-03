import { Request, Response, NextFunction } from "express";

export const logger = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: console.log method, url, and ISO timestamp
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  // TODO: call next()
  next();
};
