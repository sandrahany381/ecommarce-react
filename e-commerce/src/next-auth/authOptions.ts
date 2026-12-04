import type { NextAuthOptions, DefaultSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

declare module "next-auth" {
  interface User {
    accessToken?: string;
  }

  interface Session {
    id?: string;
    accessToken?: string;
    user: DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    routeToken?: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "myLogin",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "Enter your email",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "Enter your password",
        },
      },

      async authorize(credentials) {
        const response = await fetch(
          "https://ecommerce.routemisr.com/api/v1/auth/signin",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: credentials?.email,
              password: credentials?.password,
            }),
          }
        );

        const result = await response.json();

        if (!response.ok) {
          return null;
        }

        const decodedToken = jwtDecode<{ id: string }>(result.token);

        return {
          id: decodedToken.id,
          name: result.user.name,
          email: result.user.email,
          accessToken: result.token,
        };
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.routeToken = user.accessToken;
      }

      return token;
    },

    async session({ session, token }) {
      session.id = token.id;
      session.accessToken = token.routeToken;
      return session;
    },
  },
};