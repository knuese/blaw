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

  if (!res.ok) {
    console.error(`failed to look up ${reference}`)
    throw new Error(await res.text())
  }

  return res.json()
}
