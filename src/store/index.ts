import {configureStore} from '@reduxjs/toolkit';
import {pokeApi} from '@src/services/pokeApi';
import {setupListeners} from '@reduxjs/toolkit/query';
import {persistStore} from 'redux-persist';
import {persistedReducer} from './rootPersistedReducer';

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({serializableCheck: false}).concat(pokeApi.middleware),
});

setupListeners(store.dispatch);

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
