import {combineReducers} from 'redux';
import {pokeApi} from '@src/services/pokeApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer} from 'redux-persist';

const reducers = combineReducers({
  [pokeApi.reducerPath]: pokeApi.reducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: [pokeApi.reducerPath],
};

export const persistedReducer = persistReducer(persistConfig, reducers);
