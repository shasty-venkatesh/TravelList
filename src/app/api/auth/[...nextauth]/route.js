import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  pages: {
    signIn: "/",
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async session({ session, token }) {
      if (session?.user) {
        session.user.username = session.user.name || session.user.email?.split('@')[0];
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.username = user.name || user.email?.split('@')[0];
      }
      return token;
    },
  },
});

export { handler as GET, handler as POST };
