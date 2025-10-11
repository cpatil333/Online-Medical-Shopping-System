import type { Context } from "../context.js";
export declare const productResolvers: {
    Query: {};
    Mutation: {
        createProduct: (parent: any, { data }: any, ctx: Context) => Promise<{
            id: number;
            name: string;
            description: string | null;
            price: number;
            stock: number;
            imageUrl: string | null;
            category: string | null;
            createdAt: Date;
            updatedAt: Date;
        }>;
    };
};
//# sourceMappingURL=product.resolver.d.ts.map