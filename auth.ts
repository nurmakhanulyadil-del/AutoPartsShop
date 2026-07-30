import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import {PrismaAdapter} from '@auth/prisma-adapter';
import bcrypt from 'bcryptjs';
import {db} from '@/lib/db';
import {z} from 'zod';

export const {handlers, auth, signIn, signOut} = NextAuth({
  adapter: PrismaAdapter(db),
  session: {strategy: 'jwt'},
  providers: [Credentials({
    credentials: {email: {label: 'Email', type: 'email'}, password: {label: 'Password', type: 'password'}},
    authorize: async (credentials) => {
  console.log("LOGIN DATA:", credentials);

  const parsed = z.object({
    email: z.string().email(),
    password: z.string().min(8)
  }).safeParse(credentials);

  if (!parsed.success) {
    console.log("VALIDATION FAILED");
    return null;
  }

  const user = await db.user.findUnique({
    where: { email: parsed.data.email }
  });

  console.log("USER:", user?.email);

  if (!user?.password) {
    console.log("PASSWORD NOT FOUND");
    return null;
  }

  const passwordCorrect = await bcrypt.compare(
    parsed.data.password,
    user.password
  );

  console.log("PASSWORD CHECK:", passwordCorrect);

  if (!passwordCorrect) return null;

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role
  };
}
  })],
  callbacks: {
    jwt: ({token, user}) => { if (user) token.role = (user as {role: string}).role; return token; },
    session: ({session, token}) => {
      (session.user as {id?: string; role?: string}).id = token.sub;
      (session.user as {role?: string}).role = token.role as string;
      return session;
    }
  }
});
