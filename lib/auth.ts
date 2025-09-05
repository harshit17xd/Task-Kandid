import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import bcrypt from 'bcrypt';

function logError(error: any) {
  console.error('Auth Error:', error);
}

export const auth = betterAuth({
  emailAndPassword: {
    enabled: true,
    async register({ email, password }: { email: string, password: string }) {
      try {
        const existingUser = await db.select().from(users).where(users.email.eq(email)).single();
        if (existingUser) throw new Error('User already exists');
        const passwordHash = await bcrypt.hash(password, 10);
        await db.insert(users).values({ email, passwordHash });
      } catch (error) {
        logError(error);
        throw error;
      }
    },
    async login({ email, password }: { email: string, password: string }) {
      try {
        const user = await db.select().from(users).where(users.email.eq(email)).single();
        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
          throw new Error('Invalid email or password');
        }
        return user;
      } catch (error) {
        logError(error);
        throw error;
      }
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
      prompt: "select_account",
    },
  },
  secret: process.env.BETTER_AUTH_SECRET,
  plugins: [nextCookies()],
});
