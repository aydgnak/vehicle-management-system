import type { InferInput, InferOutput } from 'valibot'
import { emailSchema } from '@common/email'
import { passwordSchema } from '@common/password'
import { forward, nonEmpty, object, partialCheck, pipe, string } from 'valibot'

// Schema
export const registerSchema = pipe(
  object({
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: pipe(
      string('Password confirmation must be a string.'),
      nonEmpty('Please confirm your password.'),
    ),
  }),
  forward(
    partialCheck(
      [
        ['password'],
        ['confirmPassword'],
      ],
      input => input.confirmPassword.length === 0 || input.password === input.confirmPassword,
      'Passwords do not match.',
    ),
    ['confirmPassword'],
  ),
)

export type RegisterI = InferInput<typeof registerSchema>
export type RegisterO = InferOutput<typeof registerSchema>

// Response
export const registerResponseSchema = object({
  uuid: string(),
  email: string(),
})

export type RegisterR = InferOutput<typeof registerResponseSchema>
