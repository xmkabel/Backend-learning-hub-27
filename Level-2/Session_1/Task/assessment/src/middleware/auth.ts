import { Request, Response, NextFunction } from "express";
import { TokenPayload, verifyToken } from "../utils/token";

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: read "Authorization: Bearer <token>" header
  const authHeader = req.headers.authorization;
  // TODO: no header -> 401 { message: "No token provided" }
  if (!authHeader) {
    res.status(401).json({ message: "No token provided" });
    return;
  }
  // TODO: verify the token; invalid/expired -> 401
  const token = authHeader.split(" ")[1];
  if (!token) {
    res.status(401).json({ message: "No token provided" });
    return;
  }
  // TODO: attach decoded payload to req.user, then next()
  try {
    const dPayload = verifyToken(token) as TokenPayload;
    req.user = dPayload;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    if (req.user?.role !== role) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }else{
      // TODO: otherwise next()
      next();
    }
  };
};
