import { maxCodePoints, minCodePoints, pipe, regex, string } from 'valibot'

export const passwordSchema = pipe(
  string('Password must be a string.'),
  minCodePoints(8, 'Password must be at least 8 characters long.'),
  maxCodePoints(128, 'Password must be at most 128 characters long.'),
  regex(/\p{Lu}/u, 'Password must contain at least one uppercase letter.'),
  regex(/\p{Ll}/u, 'Password must contain at least one lowercase letter.'),
  regex(/\p{Nd}/u, 'Password must contain at least one digit.'),
  regex(/[\p{P}\p{S}]/u, 'Password must contain at least one special character.'),
)
