import type { Context } from "../context.js";
declare const userResolvers: {
    Query: {
        me: (_: any, __: any, ctx: Context) => Promise<{
            role: import("@prisma/client").$Enums.Role;
            id: number;
            email: string;
            fullName: string;
            passwordHash: string;
            dateJoined: Date;
        } | null>;
        users: (_: any, __: any, ctx: Context) => Promise<{
            role: import("@prisma/client").$Enums.Role;
            id: number;
            email: string;
            fullName: string;
            passwordHash: string;
            dateJoined: Date;
        }[]>;
    };
    Mutation: {
        register: (_: any, { data }: any, ctx: Context) => Promise<{
            token: string;
            user: {
                role: import("@prisma/client").$Enums.Role;
                id: number;
                email: string;
                fullName: string;
                passwordHash: string;
                dateJoined: Date;
            };
        }>;
        login: (_: any, { data }: any, ctx: Context) => Promise<{
            token: string;
            user: {
                role: import("@prisma/client").$Enums.Role;
                id: number;
                email: string;
                fullName: string;
                passwordHash: string;
                dateJoined: Date;
            };
        }>;
    };
};
export default userResolvers;
//# sourceMappingURL=user.resolver.d.ts.map