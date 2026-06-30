import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { Pokemon, PokemonListItem } from '../types/pokemonTypes';

export const pokemonApi = createApi({
  reducerPath: 'pokemonApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://pokeapi.co/api/v2/' }),
  endpoints: builder => ({
    getPokemons: builder.query<{ results: PokemonListItem[] }, void>({
      query: () => 'pokemon?limit=151',
    }),
    getPokemonByName: builder.query<Pokemon, string>({
      query: name => `pokemon/${name}`,
    }),
  }),
});

export const { useGetPokemonByNameQuery, useGetPokemonsQuery } = pokemonApi;
