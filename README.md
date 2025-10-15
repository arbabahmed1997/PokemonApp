# Pokémon App

This project fetches Pokémon data from the PokeAPI, persists the list, and shows details for each Pokémon. Built with React Native, Redux Toolkit and RTK Query.

## Requirements

- Node 18+
- react-native-cli
- Android Studio / Xcode if running on device/emulator

## Install

1. Clone repository
2. Install dependencies:
   npm install

3. Install native pods (iOS):
   cd ios && pod install

The app reads `process.env.BASE_URL` and uses `https://pokeapi.co/api/v2/` as default.

Then open your emulator and run:

npm run android

## Tests & Coverage

Run unit tests:
npm run test:coverage
