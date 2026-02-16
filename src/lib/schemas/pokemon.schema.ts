import { z } from "zod"

export const PokemonSchema = z.object({
  name: z.string(),
  height: z.number(),
  weight: z.number(),
  sprites: z.object({
    front_default: z.string().nullable(),
  }),
  types: z.array(
    z.object({
      type: z.object({
        name: z.string(),
      }),
    })
  ),
})

export type Pokemon = z.infer<typeof PokemonSchema>
