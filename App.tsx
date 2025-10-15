import React from 'react';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {store, persistor} from '@src/store';
import {NavigationContainer} from '@react-navigation/native';
import AppNavigator from '@src/navigation/AppNavigator';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {View, ActivityIndicator} from 'react-native';

const Loading = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <ActivityIndicator />
  </View>
);

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={<Loading />} persistor={persistor}>
        <SafeAreaProvider>
          <NavigationContainer>
            <AppNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;
