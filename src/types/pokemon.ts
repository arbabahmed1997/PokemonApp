export type PokemonListResult = {
  name: string;
  url: string;
};

export type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListResult[];
};

export type Pokemon = {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    other?: any;
  };
  height: number;
  weight: number;
  types: {slot: number; type: {name: string; url: string}}[];
};
