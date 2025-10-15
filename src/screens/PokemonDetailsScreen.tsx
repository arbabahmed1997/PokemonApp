import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {useGetPokemonDetailQuery} from '@src/services/pokeApi';
import dims from '@src/theme/dimensions';
import colors from '@src/theme/colors';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '@src/navigation/AppNavigator';
import {capitalize} from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export default function PokemonDetailsScreen({route}: Props) {
  // Extract ID or name from URL
  const {url, name} = route.params;
  const match = url.match(/\/pokemon\/(\d+)\//);
  const idOrName = match ? match[1] : name;

  const {data, isLoading, error} = useGetPokemonDetailQuery({
    idOrName: String(idOrName),
  });

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }
  if (error || !data) {
    return (
      <View style={styles.center}>
        <Text>Failed to load details.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image
        source={{uri: data.sprites.front_default || undefined}}
        style={styles.image}
      />
      <Text style={styles.name}>{capitalize(data.name)}</Text>
      <Text>Id: {data.id}</Text>
      <Text>Height: {data.height}</Text>
      <Text>Weight: {data.weight}</Text>
      <View style={styles.types}>
        <Text style={{fontWeight: '700'}}>Types</Text>
        {data.types.map(t => (
          <Text key={t.slot}>{t.type.name}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {alignItems: 'center', padding: dims.padding},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  image: {
    width: dims.bigImage,
    height: dims.bigImage,
    marginBottom: dims.spacingSmall,
  },
  name: {
    fontSize: dims.fontXLarge,
    fontWeight: '700',
    marginBottom: dims.spacingSmall,
  },
  types: {marginTop: dims.spacingSmall, alignItems: 'center'},
});
