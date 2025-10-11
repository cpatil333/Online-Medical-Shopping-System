import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { makeExecutableSchema } from "@graphql-tools/schema";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { readFileSync } from "fs";
import cors from "cors";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { context } from "./context.js";
import userResolvers from "./resolvers/user.resolver.js";
import { productResolvers } from "./resolvers/product.resolver.js";
import { fileURLToPath } from "url";
import { cartResolvers } from "./resolvers/cart.resolver.js";
import { cartItemResolvers } from "./resolvers/cartItem.resolver.js";
// ✅ define __dirname equivalent for ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// ✅ Load GraphQL schemas
const typeDefs = [
    readFileSync(path.join(__dirname, "typeDefs/user.graphql"), "utf-8"),
    readFileSync(path.join(__dirname, "typeDefs/product.graphql"), "utf-8"),
    readFileSync(path.join(__dirname, "typeDefs/order.graphql"), "utf-8"),
    readFileSync(path.join(__dirname, "typeDefs/cart.graphql"), "utf-8"),
    readFileSync(path.join(__dirname, "typeDefs/cartItem.graphql"), "utf-8"),
    readFileSync(path.join(__dirname, "typeDefs/Prescription.graphql"), "utf-8"),
];
// ✅ Merge resolvers
const resolvers = mergeResolvers([
    userResolvers,
    productResolvers,
    cartResolvers,
    cartItemResolvers,
]);
const schema = makeExecutableSchema({
    typeDefs: mergeTypeDefs(typeDefs),
    resolvers,
});
const server = new ApolloServer({
    schema,
});
startStandaloneServer(server, {
    listen: { port: 4000 },
    context: async ({ req }) => context(req),
}).then(({ url }) => {
    console.log(`🚀 Server ready at: ${url}`);
});
//# sourceMappingURL=index.js.map