export const productResolvers = {
    Query: {},
    Mutation: {
        createProduct: async (parent, { data }, ctx) => {
            return await ctx.prisma.product.create({
                data: {
                    name: data.name,
                    description: data.description,
                    price: parseFloat(data.price),
                    stock: parseInt(data.stock),
                    imageUrl: data.imageUrl,
                    category: data.category,
                },
            });
        },
    },
};
//# sourceMappingURL=product.resolver.js.map