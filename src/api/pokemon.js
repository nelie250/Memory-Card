export async function fetchPokemonCards(count = 12) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${count}`)
  if (!response.ok) throw new Error('Failed to fetch pokemon list')
  const data = await response.json()

  const detailPromises = data.results.map(async (result) => {
    const res = await fetch(result.url)
    if (!res.ok) throw new Error(`Failed to fetch details for ${result.name}`)
    const json = await res.json()
    return {
      id: json.id,
      name: json.name,
      image: json.sprites.other['official-artwork'].front_default || json.sprites.front_default,
    }
  })

  const cards = await Promise.all(detailPromises)
  return cards.filter((card) => card.image).map((card) => ({ ...card }))
}
