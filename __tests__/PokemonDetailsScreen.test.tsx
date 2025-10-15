import React from 'react';
import {render} from '@testing-library/react-native';
import PokemonDetailsScreen from '@src/screens/PokemonDetailsScreen';
import * as api from '@src/services/pokeApi';

// mock get detail hook
jest.spyOn(api, 'useGetPokemonDetailQuery').mockImplementation(() => {
  return {
    data: {
      id: 1,
      name: 'bulbasaur',
      sprites: {front_default: 'https://pokeapi.co/sprite.png'},
      height: 7,
      weight: 69,
      types: [{slot: 1, type: {name: 'grass', url: ''}}],
    },
    isLoading: false,
    error: null,
  };
});

test('renders detail screen content', () => {
  const route = {
    params: {
      url: 'https://pokeapi.co/api/v2/pokemon/1/',
      name: 'bulbasaur',
    },
  } as any;
  const {getByText} = render(
    <PokemonDetailsScreen route={route} navigation={undefined as any} />,
  );
  expect(getByText('Bulbasaur')).toBeTruthy();
  expect(getByText('Id: 1')).toBeTruthy();
  expect(getByText('Height: 7')).toBeTruthy();
  expect(getByText('Weight: 69')).toBeTruthy();
});
