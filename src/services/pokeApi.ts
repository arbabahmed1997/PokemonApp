import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {PokemonListResponse, Pokemon} from '@src/types/pokemon';

// read BASE_URL from env or default
const BASE_URL = process.env.BASE_URL || 'https://pokeapi.co/api/v2/';

export const pokeApi = createApi({
  reducerPath: 'pokeApi',
  baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
  endpoints: builder => ({
    getPokemonList: builder.query<
      PokemonListResponse,
      {limit?: number; offset?: number}
    >({
      query: ({limit = 20, offset = 0}) =>
        `pokemon?limit=${limit}&offset=${offset}`,
    }),
    getPokemonDetail: builder.query<Pokemon, {idOrName: string}>({
      query: ({idOrName}) => `pokemon/${idOrName}/`,
    }),
  }),
});

export const {useGetPokemonListQuery, useGetPokemonDetailQuery} = pokeApi;
