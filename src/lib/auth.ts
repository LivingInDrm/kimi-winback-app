import { prisma } from '@/lib/prisma';
import bcryptjs from 'bcryptjs';
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string }
        });
        if (!user || !user.password) return null;
        const valid = await bcryptjs.compare(credentials.password as string, user.password);
        if (!valid) return null;
        return user as unknown as Record<string, unknown>;
      }
    })
  ],
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/auth/sign-in'
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id as string;
      }
      return token;
    },
    async session({ session, token }) {
      if (token?.id) {
        (session.user as { id?: string }).id = token.id as string;
      }
      return session;
    }
  }
});

export { auth, signIn, signOut };
export const GET = handlers.GET;
export const POST = handlers.POST;
