import type { Context } from "../context.js";

export const cartItemResolvers = {
  Query: {},
  Mutation: {
    addToCartItem: async (parent: any, { data }: any, ctx: Context) => {
      return await ctx.prisma.cartItem.create({
        data: {
          cartId: parseInt(data.cartId),
          productId: parseInt(data.productId),
          quantity: parseInt(data.quantity),
        },
      });
    },
  },
};
