import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();

export interface Context {
  prisma: PrismaClient;
  userId: number | null;
  role: string | null;
}

export const context = (req: any): Context => {
  const token = req.headers.authorization?.replace("Bearer ", "");
  let userId: number | null = null;
  let role: string | null = null;

  if (token) {
    try {
      const decoded: any = jwt.verify(
        token,
        process.env.JWT_SECRET || "secret123"
      );
      userId = decoded.userId;
      role = decoded.role;
    } catch (err) {
      console.warn("Invalid token");
    }
  }

  return { prisma, userId, role };
};
