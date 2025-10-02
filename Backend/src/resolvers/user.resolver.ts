import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.js";
import type { Context } from "../context.js";

const userResolvers = {
  Query: {
    me: async (_: any, __: any, ctx: Context) => {
      if (!ctx.userId) throw new Error("Not authenticated");
      return ctx.prisma.user.findUnique({ where: { id: ctx.userId } });
    },
    users: async (_: any, __: any, ctx: Context) => {
      if (ctx.role !== "ADMIN") throw new Error("Not authorized");
      return ctx.prisma.user.findMany();
    },
  },

  Mutation: {
    register: async (_: any, { data }: any, ctx: Context) => {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      const user = await ctx.prisma.user.create({
        data: {
          fullName: data.fullName,
          email: data.email,
          passwordHash: hashedPassword,
          role: data.role || "USER",
        },
      });

      const token = generateToken(user.id, user.role);
      return { token, user };
    },

    login: async (_: any, { data }: any, ctx: Context) => {
      const user = await ctx.prisma.user.findUnique({
        where: { email: data.email },
      });
      if (!user) throw new Error("User not found");

      const valid = await bcrypt.compare(data.password, user.passwordHash);
      if (!valid) throw new Error("Invalid password");

      const token = generateToken(user.id, user.role);
      return { token, user };
    },
  },
};

export default userResolvers;
