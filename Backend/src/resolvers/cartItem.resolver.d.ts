import type { Context } from "../context.js";
export declare const cartItemResolvers: {
    Query: {};
    Mutation: {
        addToCartItem: (parent: any, { data }: any, ctx: Context) => Promise<{
            id: number;
            quantity: number;
            cartId: number;
            productId: number;
        }>;
    };
};
//# sourceMappingURL=cartItem.resolver.d.ts.map