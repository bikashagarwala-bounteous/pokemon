import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { getPokemonDetails, getPokemons } from "./data"

const LIMIT = 20

export const useGetPokemons = () => {
    return useInfiniteQuery({
        queryKey: ["pokemons"],
        queryFn: ({ pageParam = 0 }) => getPokemons(LIMIT, pageParam as number),
        initialPageParam: 0,
        getNextPageParam: (lastPage: { next?: string, count?: number, previous?: string, results?: any[] }) => {
            if (!lastPage.next) return undefined

            const url = new URL(lastPage.next)
            const nextOffset = url.searchParams.get("offset")

            return nextOffset ? Number(nextOffset) : undefined
        },
        staleTime: 1000 * 60 * 5,
    })
}

export const useGetPokemonDetails = (name: string) => {
    return useQuery({
        queryKey: ["pokemonDetails", name],
        queryFn: () => getPokemonDetails(name),
        staleTime: 1000 * 60 * 5,
        enabled: !!name,
    })
}


