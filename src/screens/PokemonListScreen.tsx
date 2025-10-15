import React, {useMemo, useState, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Button,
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

export default function PokemonListScreen({navigation}: Props) {
  const [offset, setOffset] = useState(0);

  const {data, error, isLoading, isFetching} = useGetPokemonListQuery({
    limit: PAGE_SIZE,
    offset,
  });

  const results = data?.results ?? [];

  const loadMore = useCallback(() => {
    if (data && data.next) {
      setOffset(prev => prev + PAGE_SIZE);
    }
  }, [data]);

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
        <Text>Something went wrong loading list</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        testID="pokemon-flatlist"
        data={results}
        renderItem={renderItem}
        keyExtractor={i => i.name}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={() => (isFetching ? <ActivityIndicator /> : null)}
      />
      <View style={styles.footer}>
        <Text style={styles.footerText}>Results: {data?.count ?? '-'}</Text>
        <Button title="Refresh" onPress={() => setOffset(0)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  footer: {
    padding: dims.padding,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: colors.card,
  },
  footerText: {marginBottom: 4},
});
