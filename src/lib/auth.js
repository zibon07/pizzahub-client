
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI);


export const auth = betterAuth({
    database: mongodbAdapter(client.db('pizzahub'), { client }),
    emailAndPassword:
    {
        enabled: true,
        minPasswordLength: 6
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        },
    },

});