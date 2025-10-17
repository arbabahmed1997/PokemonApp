import React from 'react';
import {render, screen} from '@testing-library/react-native';
import PokemonDetailsScreen from '@src/screens/PokemonDetailsScreen';
import * as api from '@src/services/pokeApi';

// Mock get detail hook
jest.spyOn(api, 'useGetPokemonDetailQuery').mockImplementation(() => {
  return {
    data: {
      id: 1,
      name: 'bulbasaur',
      sprites: {
        front_default: 'https://pokeapi.co/sprite.png',
      },
      height: 7, // decimeters
      weight: 69, // hectograms
      types: [{slot: 1, type: {name: 'grass', url: ''}}],
    },
    isLoading: false,
    error: null,
  };
});

test('renders details screen layout with proper labels and values', () => {
  const route = {
    params: {
      url: 'https://pokeapi.co/api/v2/pokemon/1/',
      name: 'bulbasaur',
    },
  } as any;

  render(<PokemonDetailsScreen route={route} navigation={undefined as any} />);

  expect(screen.getByText('Name')).toBeTruthy();
  expect(screen.getAllByText('Bulbasaur').length).toBeGreaterThanOrEqual(1);

  expect(screen.getByText('Height')).toBeTruthy();
  expect(screen.getByText('70.0 cm')).toBeTruthy();

  expect(screen.getByText('Weight')).toBeTruthy();
  expect(screen.getByText('6.9 kg')).toBeTruthy();

  expect(screen.getByText('Types')).toBeTruthy();
  expect(screen.getByText('Grass')).toBeTruthy();
});
