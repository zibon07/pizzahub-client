
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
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
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }
    },
    user: {
        additionalFields: {
            role: { type: ["customer", "vendor", "admin"], defaultValue: "customer" },
            isBlocked: { type: "boolean", required: false, defaultValue: false, input: false },
            subscriptionPlan: { type: "string", required: false, defaultValue: "free", input: false },
            subscriptionExpiresAt: { type: "date", required: false, input: false },
        },
    },
    databaseHooks: {
        user: {
            create: {
                before: async (user) => ({
                    data: {
                        ...user,
                        role: user.role === "vendor" ? "vendor" : "customer",
                        isBlocked: false,
                    },
                }),
            },
        },
    },
    plugins: [jwt({
        jwt: {
            expirationTime: "15m",
            definePayload: () => ({}), // identity only; Express reads role and block status from the database
        },
    })],




});