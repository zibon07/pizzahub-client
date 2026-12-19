
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("pizzahub");

export const auth = betterAuth({
    database: mongodbAdapter(db, { client }),
    emailAndPassword:
    {
        enabled: true,
        minPasswordLength: 6
    },
    user: {
        additionalFields: {
            role: { type: ["customer", "vendor", "admin"], defaultValue: "customer" },
            isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
        },
        socialProviders: {
            google: {
                clientId: process.env.GOOGLE_CLIENT_ID,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            },
            // user: {
            //     additionalFields: {
            //         role: { type: "string", required: false, defaultValue: "customer" },
            //         isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
            //     },
        },
        // databaseHooks: {
        //     user: {
        //         create: {
        //             before: async (user) => ({
        //                 data: {
        //                     ...user,
        //                     role: user.role === "vendor" ? "vendor" : "customer",
        //                     isBlocked: false,
        //                 },
        //             }),
        //         },
        //     },
        // },
    },

});