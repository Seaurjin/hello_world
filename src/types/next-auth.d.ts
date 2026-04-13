import type { DefaultSession, DefaultUser } from "next-auth";
import type { DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      tier: string;
      credits: number;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    tier?: string;
    credits?: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    id: string;
    tier: string;
    credits: number;
  }
}
