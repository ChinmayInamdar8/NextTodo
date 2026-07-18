import NextAuth, { AuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const authOptions: AuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks:{
    async jwt({token, account}){
        if(account){
            token.accessToken = account?.access_token
        }
        return token;
    },
    async session({session, token}){
        (session as any).accessToken = token.accessToken;
        return session;
    }
  },
  pages:{
    signIn:'/auth/login',
    error:'/auth/login'
  },
  secret:process.env.AUTH_SECRET!,
  session:{
    strategy:"jwt"
  }
};

const handler = NextAuth(authOptions);

export {handler as GET, handler as POST};
