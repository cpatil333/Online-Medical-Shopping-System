import type { Context } from "../context.js";

export const cartResolvers = {
  Query: {},
  Mutation: {
    addToCart: async (parent: any, { data }: any, ctx: Context) => {
      return await ctx.prisma.cart.create({
        data: {
          ...data,
        },
      });
    },
  },
};
