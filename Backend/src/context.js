import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
const prisma = new PrismaClient();
export const context = (req) => {
    const token = req.headers.authorization?.replace("Bearer ", "");
    let userId = null;
    let role = null;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");
            userId = decoded.userId;
            role = decoded.role;
        }
        catch (err) {
            console.warn("Invalid token");
        }
    }
    return { prisma, userId, role };
};
//# sourceMappingURL=context.js.map