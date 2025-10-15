import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import PokemonListScreen from '@src/screens/PokemonListScreen';
import PokemonDetailsScreen from '@src/screens/PokemonDetailsScreen';

export type RootStackParamList = {
  List: undefined;
  Details: {url: string; name: string};
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="List">
      <Stack.Screen
        name="List"
        component={PokemonListScreen}
        options={{title: 'Pokemon'}}
      />
      <Stack.Screen
        name="Details"
        component={PokemonDetailsScreen}
        options={{title: 'Details'}}
      />
    </Stack.Navigator>
  );
}
