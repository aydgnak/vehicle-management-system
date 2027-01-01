import type { InferInput, InferOutput } from 'valibot'
import { emailSchema } from '@common/email'
import { passwordSchema } from '@common/password'
import { object } from 'valibot'

export const loginSchema = object({
  email: emailSchema,
  password: passwordSchema,
})

export type LoginI = InferInput<typeof loginSchema>
export type LoginO = InferOutput<typeof loginSchema>
