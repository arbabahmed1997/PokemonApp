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

const PokemonDetailsScreen = ({route}: Props) => {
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

  const heightInCm = (data.height * 10).toFixed(1); // 1 decimeter = 10 cm
  const weightInKg = (data.weight / 10).toFixed(1); // 1 hectogram = 0.1 kg

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image
        source={{
          uri:
            data.sprites.other?.home?.front_default ??
            data.sprites.front_default ??
            undefined,
        }}
        style={styles.image}
      />
      <Text style={styles.title}>{capitalize(data.name)}</Text>

      <View style={styles.infoContainer}>
        <Row label="Name" value={capitalize(data.name)} />
        <Row label="Height" value={`${heightInCm} cm`} />
        <Row label="Weight" value={`${weightInKg} kg`} />
        <Row
          label="Types"
          value={data.types.map(t => capitalize(t.type.name)).join(', ')}
          hideDivider
        />
      </View>
    </ScrollView>
  );
};

export default PokemonDetailsScreen;

const Row = ({
  label,
  value,
  hideDivider = false,
}: {
  label: string;
  value: string;
  hideDivider?: boolean;
}) => (
  <View style={styles.rowContainer}>
    <View style={styles.row}>
      <Text style={styles.key}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
    {!hideDivider && <View style={styles.divider} />}
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: colors.background},
  content: {alignItems: 'center', padding: dims.padding},
  center: {flex: 1, justifyContent: 'center', alignItems: 'center'},
  image: {
    width: dims.bigImage,
    height: dims.bigImage,
    marginBottom: dims.spacingSmall,
  },
  title: {
    fontSize: dims.fontXLarge,
    fontWeight: '700',
    marginBottom: dims.spacingSmall,
    color: colors.text,
  },
  infoContainer: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: dims.borderRadius,
    paddingHorizontal: dims.padding,
    paddingVertical: dims.spacingSmall,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: {width: 0, height: 1},
    shadowRadius: 2,
    elevation: 2,
  },
  rowContainer: {width: '100%'},
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: dims.spacingSmall,
  },
  key: {
    fontWeight: '700',
    fontSize: dims.fontLarge,
    color: colors.text,
  },
  value: {
    fontSize: dims.fontLarge,
    color: colors.muted,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
