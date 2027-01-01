import { email, pipe, string, trim } from 'valibot'

export const emailSchema = pipe(
  string('Email must be a string.'),
  trim(),
  email('Please enter a valid email address.'),
)
