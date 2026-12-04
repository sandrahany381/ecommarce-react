import { decode } from "next-auth/jwt"
import { cookies } from "next/headers"
import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOptions";

export async  function getMyToken(){
      const cookie = await cookies()
        const myToken = cookie.get('next-auth.session-token')?.value
        const decodedToken = await decode({ token: myToken, secret: process.env.NEXTAUTH_SECRET! })
        const token = decodedToken?.accessToken



         const session = await getServerSession(authOptions);
  return session?.accessToken;
}