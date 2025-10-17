// __tests__/PokemonListScreen.test.tsx
import React from 'react';
import {render} from '@testing-library/react-native';
import PokemonListScreen from '@src/screens/PokemonListScreen';
import * as api from '@src/services/pokeApi';
import {NavigationContainer} from '@react-navigation/native';

const firstPage = {
  count: 4,
  next: 'https://pokeapi.co/api/v2/pokemon?offset=20&limit=20',
  previous: null,
  results: [
    {name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/'},
    {name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/'},
  ],
};
const secondPage = {
  count: 4,
  next: null,
  previous: 'https://pokeapi.co/api/v2/pokemon?offset=0&limit=20',
  results: [
    {name: 'venusaur', url: 'https://pokeapi.co/api/v2/pokemon/3/'},
    {name: 'charmander', url: 'https://pokeapi.co/api/v2/pokemon/4/'},
  ],
};

let callCount = 0;
jest.spyOn(api, 'useGetPokemonListQuery').mockImplementation(() => {
  const data = callCount === 0 ? firstPage : secondPage;
  callCount++;
  return {data, isLoading: false, isFetching: false, error: null};
});

test('renders Pokemon list and concatenates on pagination', () => {
  const navigation = {navigate: jest.fn()} as any;
  const {getByText} = render(
    <NavigationContainer>
      <PokemonListScreen navigation={navigation} />
    </NavigationContainer>,
  );

  expect(getByText('Bulbasaur')).toBeTruthy();
  expect(getByText('Ivysaur')).toBeTruthy();

  render(
    <NavigationContainer>
      <PokemonListScreen navigation={navigation} />
    </NavigationContainer>,
  );

  expect(getByText('Venusaur')).toBeTruthy();
  expect(getByText('Charmander')).toBeTruthy();
});
