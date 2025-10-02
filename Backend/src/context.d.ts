import { PrismaClient } from "@prisma/client";
export interface Context {
    prisma: PrismaClient;
    userId: number | null;
    role: string | null;
}
export declare const context: (req: any) => Context;
//# sourceMappingURL=context.d.ts.map