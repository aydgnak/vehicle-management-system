import { check, pipe, string } from 'valibot'

export function envUrlPipe(protocols: readonly string[]) {
  return pipe(
    string(),
    check((value) => {
      const url = URL.parse(value)

      return url !== null
        && protocols.includes(url.protocol)
        && url.hostname !== ''
    }, `Expected a valid URL with a hostname and one of these protocols: ${protocols.join(', ')}.`),
  )
}
