export const cartResolvers = {
    Query: {},
    Mutation: {
        addToCart: async (parent, { data }, ctx) => {
            return await ctx.prisma.cart.create({
                data: {
                    ...data,
                },
            });
        },
    },
};
//# sourceMappingURL=cart.resolver.js.map