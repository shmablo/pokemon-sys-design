export interface Pokemon {
    id: string;
    name: string;

    sprites: {
    front_default: string;
    };

}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  results: PokemonListItem[];
}