import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { neon } from '@neondatabase/serverless';
import { compare } from 'bcryptjs';
import { z } from 'zod';

const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(rawCredentials) {
        const parsed = credentialsSchema.safeParse(rawCredentials);
        if (!parsed.success) return null;
        const databaseUrl = process.env.DATABASE_URL;
        if (!databaseUrl) throw new Error('DATABASE_URL is not configured.');
        const sql = neon(databaseUrl);
        const rows = await sql`
          SELECT id, email, name, password_hash
          FROM admin_users
          WHERE lower(email) = lower(${parsed.data.email})
          LIMIT 1
        `;
        const user = rows[0] as
          | { id: number; email: string; name: string; password_hash: string }
          | undefined;
        if (!user) return null;
        const validPassword = await compare(parsed.data.password, user.password_hash);
        if (!validPassword) return null;
        return { id: String(user.id), email: user.email, name: user.name };
      },
    }),
  ],
});
