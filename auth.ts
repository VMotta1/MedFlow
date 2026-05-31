import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

interface MockDoctor {
  id: string
  email: string
  password: string
  name: string
  role: string
}

const MOCK_DOCTORS: ReadonlyArray<MockDoctor> = [
  {
    id: "1",
    email: "dr.wu@medflow.ca",
    password: "password123",
    name: "Dr. Bella Wu",
    role: "Family Physician",
  },
  {
    id: "2",
    email: "dr.chen@medflow.ca",
    password: "password123",
    name: "Dr. James Chen",
    role: "Internist",
  },
] as const

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email as string | undefined
        const password = credentials?.password as string | undefined

        if (!email || !password) {
          return null
        }

        const doctor = MOCK_DOCTORS.find(
          (d) => d.email === email && d.password === password
        )

        if (!doctor) {
          return null
        }

        return {
          id: doctor.id,
          name: doctor.name,
          email: doctor.email,
          role: doctor.role,
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        const userWithRole = user as typeof user & { role?: string }
        token.role = userWithRole.role
      }
      return token
    },
    session({ session, token }) {
      if (token.role && typeof token.role === "string") {
        session.user.role = token.role
      }
      return session
    },
  },
})
