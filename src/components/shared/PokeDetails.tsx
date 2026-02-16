import { useParams } from "react-router-dom"
import { useGetPokemonDetails } from "@/lib/hooks"
import { Card, CardContent, CardHeader } from "../ui/card"

const PokeDetails = () => {
  const { name } = useParams<{ name: string }>()

  const { data, isLoading, isError } = useGetPokemonDetails(name!)

  if (isLoading) return <div className="p-6">Loading...</div>
  if (isError || !data)
    return <div className="p-6">Error loading Pokémon</div>

  return (
    <div className="container mx-auto p-6">
      <Card className="max-w-xl mx-auto">
        <CardHeader className="text-2xl font-bold capitalize text-center">
          {data.name}
        </CardHeader>

        <CardContent className="space-y-4 text-center">

          {data.sprites.front_default && (
            <img
              src={data.sprites.front_default}
              alt={data.name}
              className="mx-auto w-40 h-40"
            />
          )}

          <div>
            <p><strong>Height:</strong> {data.height}</p>
            <p><strong>Weight:</strong> {data.weight}</p>
            <p>
              <strong>Types:</strong>{" "}
              {data.types.map((t) => t.type.name).join(", ")}
            </p>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}

export default PokeDetails
