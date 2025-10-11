import type { Context } from "../context.js";
export declare const cartResolvers: {
    Query: {};
    Mutation: {
        addToCart: (parent: any, { data }: any, ctx: Context) => Promise<{
            userId: number;
            id: number;
            createdAt: Date;
        }>;
    };
};
//# sourceMappingURL=cart.resolver.d.ts.map