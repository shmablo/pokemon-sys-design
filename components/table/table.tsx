'use client'

import { getFirstGenPokemon } from "@/lib/api/pokemon"
import { Pokemon, PokemonListResponse } from "@/lib/types/pokemonType"
import { Card, Container, SimpleGrid, Text, Image } from "@mantine/core"
import capitalize from "@/lib/util/capitalize"
import useSWR from "swr"

export default function Table() {
    const {data, isLoading, error} = useSWR<PokemonListResponse>('pokemon-151', getFirstGenPokemon)

    if(error){
        <Text>
            There was an error catching the Pokemon
        </Text>
    }

    if(isLoading){
        <Text>
            Loading...
        </Text>
    }

    return (
        <>
            <Container size="md" py="xl">
                <SimpleGrid 
                cols={4}
                spacing="md"
                >
                {data?.results?.map((p: any, index) => (
                    <Card key={p.name} shadow="sm" padding="md">
                        <Image
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                            alt={p.name}
                            radius={"md"}
                        />
                        <Text>{capitalize(p.name)}</Text>
                    </Card>
                ))}
            </SimpleGrid>
            </Container>        
        </>
    )
}