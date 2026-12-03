import jwt from "jsonwebtoken";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  // TODO: jwt.sign with process.env.JWT_SECRET, expiresIn "1h"
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
  return token;
};

export const verifyToken = (token: string): TokenPayload => {
  // TODO: jwt.verify with process.env.JWT_SECRET
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
  }
  const vToken = jwt.verify(token, process.env.JWT_SECRET) as TokenPayload;
  // TODO: throw if invalid/expired
  if (!vToken) {
    throw new Error("Invalid or expired token");
  }
  return vToken;
};
