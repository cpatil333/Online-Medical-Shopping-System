export const cartItemResolvers = {
    Query: {},
    Mutation: {
        addToCartItem: async (parent, { data }, ctx) => {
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
//# sourceMappingURL=cartItem.resolver.js.map