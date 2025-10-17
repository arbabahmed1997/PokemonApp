import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import {useGetPokemonListQuery} from '@src/services/pokeApi';
import PokemonCard from '@src/components/PokemonCard';
import dims from '@src/theme/dimensions';
import colors from '@src/theme/colors';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '@src/navigation/AppNavigator';
import {PokemonListResult} from '@src/types/pokemon';

type Props = NativeStackScreenProps<RootStackParamList, 'List'>;

const PAGE_SIZE = 20;

const PokemonListScreen = ({navigation}: Props) => {
  const [offset, setOffset] = useState(0);
  const [pokemonList, setPokemonList] = useState<PokemonListResult[]>([]);

  const {data, error, isLoading, isFetching} = useGetPokemonListQuery({
    limit: PAGE_SIZE,
    offset,
  });

  useEffect(() => {
    if (data?.results?.length) {
      setPokemonList(prev => {
        const existingNames = new Set(prev.map(p => p.name));
        const newOnes = data.results.filter(p => !existingNames.has(p.name));
        return [...prev, ...newOnes];
      });
    }
  }, [data]);

  const loadMore = useCallback(() => {
    if (data?.next && !isFetching) {
      setOffset(prev => prev + PAGE_SIZE);
    }
  }, [data, isFetching]);

  const renderItem = ({item}: {item: PokemonListResult}) => (
    <PokemonCard
      item={item}
      onPress={() =>
        navigation.navigate('Details', {url: item.url, name: item.name})
      }
    />
  );

  if (isLoading && !data) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error && !data) {
    return (
      <View style={styles.center}>
        <Text>Something went wrong loading Pokémon list.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        testID="pokemon-flatlist"
        data={pokemonList}
        renderItem={renderItem}
        keyExtractor={i => i.name}
        onEndReached={loadMore}
        onEndReachedThreshold={0.2}
        showsVerticalScrollIndicator
        ListFooterComponent={() => (isFetching ? <ActivityIndicator /> : null)}
      />
    </View>
  );
};

export default PokemonListScreen;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
});
