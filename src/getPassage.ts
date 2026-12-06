export interface TResponse {
  reference: string
  text: string
}

export const getPassage = async (
  reference: string,
  translation = 'web'
): Promise<TResponse> => {
  const ref = encodeURIComponent(reference)
  const query = new URLSearchParams({ translation })

  const res = await fetch(`https://bible-api.com/${ref}?${query}`)

  const data: TResponse | { error: string } = await res.json()

  if ('error' in data) {
    throw new Error(`${reference} not found`)
  }

  return data
}
