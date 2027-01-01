import type { InferOutput } from 'valibot'
import { email, number, object, pipe, string, uuid } from 'valibot'

export const authenticatedUserSchema = object({
  id: number(),
  uuid: pipe(string(), uuid()),
  email: pipe(string(), email()),
})

export type AuthenticatedUser = InferOutput<typeof authenticatedUserSchema>

declare module '@nestjs/authentication' {
  interface AuthenticationTypes {
    user: AuthenticatedUser
  }
}
