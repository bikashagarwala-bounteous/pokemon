import { useEffect, useRef } from "react"
import PokeCard from "./shared/PokeCard"
import { useGetPokemons } from "@/lib/hooks"

const PokemonList = () => {
    const {
        data,
        isLoading,
        isError,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useGetPokemons()

    const loaderRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasNextPage) {
                    fetchNextPage()
                }
            },
            { threshold: 1 }
        )

        if (loaderRef.current) {
            observer.observe(loaderRef.current)
        }

        return () => {
            if (loaderRef.current) {
                observer.unobserve(loaderRef.current)
            }
        }
    }, [fetchNextPage, hasNextPage])

    if (isLoading) return <div>Loading...</div>
    if (isError) return <div>Error fetching pokemons</div>

    const pokemons = data?.pages.flatMap((page) => page.results)

    return (
        <div className="container mx-auto p-6">
            <h2 className="text-2xl font-bold mb-6">Pokémon List</h2>

            <div className="grid gap-4 md:grid-cols-3">
                {pokemons?.map((pokemon: any) => (
                    <PokeCard
                        key={pokemon.name}
                        name={pokemon.name}
                        url={pokemon.url}
                    />
                ))}
            </div>

            <div ref={loaderRef} className="h-10 flex justify-center mt-6">
                {isFetchingNextPage && <p>Loading more Pokémon...</p>}
            </div>
        </div>
    )
}

export default PokemonList
