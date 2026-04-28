import { apiClient } from './client';
import { Pokemon, PokemonListResponse } from '@/lib/types/pokemonType';

export function getPokemon(pokemon: string){
    return apiClient<Pokemon>(`/pokemon/${pokemon}`);
}

export function getFirstGenPokemon(){
    return apiClient<PokemonListResponse>('/pokemon?limit=151');
}