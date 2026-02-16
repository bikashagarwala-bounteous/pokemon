import { PokemonSchema } from "./schemas/pokemon.schema"

export const getPokemons = async (limit: number, offset: number) => {
    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
    )

    if (!response.ok) {
        throw new Error("Failed to fetch pokemons")
    }

    return response.json()
}


export const getPokemonDetails = async (name: string) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)

  if (!response.ok) {
    throw new Error("Failed to fetch pokemon details")
  }

  const data = await response.json()

  const parsed = PokemonSchema.safeParse(data)

  if (!parsed.success) {
    console.error(parsed.error)
    throw new Error("Invalid Pokémon data structure")
  }

  return parsed.data
}

