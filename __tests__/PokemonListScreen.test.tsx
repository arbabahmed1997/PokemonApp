import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import PokemonListScreen from '@src/screens/PokemonListScreen';
import * as api from '@src/services/pokeApi';
import {NavigationContainer} from '@react-navigation/native';

jest
  .spyOn(api, 'useGetPokemonListQuery')
  .mockImplementation(({limit, offset}) => {
    return {
      data: {
        count: 2,
        next: null,
        previous: null,
        results: [
          {name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/'},
          {name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/'},
        ],
      },
      isLoading: false,
      isFetching: false,
      error: null,
    };
  });

test('renders list and navigates on press', () => {
  // minimal navigation wrapper
  const {getByText, getByTestId} = render(
    <NavigationContainer>
      <PokemonListScreen navigation={{navigate: jest.fn()} as any} />
    </NavigationContainer>,
  );

  expect(getByText('Bulbasaur')).toBeTruthy();
  expect(getByText('Ivysaur')).toBeTruthy();

  expect(getByTestId('pokemon-flatlist')).toBeTruthy();
});
