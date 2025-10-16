import React, { useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  ListRenderItem,
} from 'react-native';

const { width } = Dimensions.get('window');

type CardItem = {
  id: number;
  title: string;
  description: string;
  image: string;
};

const cards: CardItem[] = [
  {
    id: 1,
    title: 'Beautiful Nature',
    description: 'Feel the serenity of green mountains and clear skies.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
  },
  {
    id: 2,
    title: 'Sunny Beach',
    description: 'Relax and enjoy the sound of waves hitting the shore.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
  },
  {
    id: 3,
    title: 'Urban Adventure',
    description: 'Discover the energy and culture of the city lights.',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156',
  },
  {
    id: 4,
    title: 'Snowy Mountains',
    description: 'Breathe in the crisp air and embrace winter’s beauty.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470',
  },
  {
    id: 5,
    title: 'Forest Pathway',
    description: 'Walk into the calm forest and feel close to nature.',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-1.2.1',
  },
  {
    id: 6,
    title: 'Desert Dunes',
    description: 'Marvel at the golden sands shaped by the wind.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
  },
  {
    id: 7,
    title: 'Peaceful Lake',
    description: 'Find stillness by the calm waters reflecting the sky.',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1',
  },
  {
    id: 8,
    title: 'Colorful Village',
    description: 'Experience charm and culture in vibrant streets.',
    image: 'https://images.unsplash.com/photo-1493558103817-58b2924bce98',
  },
  {
    id: 9,
    title: 'Tropical Paradise',
    description: 'A dreamy island escape surrounded by turquoise waters.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
  },
  {
    id: 10,
    title: 'Starry Night',
    description: 'Gaze at the endless stars under a peaceful sky.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d',
  },
];

const MainScreen: React.FC = () => {
  const flatListRef = useRef<FlatList<CardItem>>(null);

  const handleButtonPress = () => {
    flatListRef.current?.scrollToIndex({
      index: 6,
      animated: true,
    });
  };

  const handleScrollToIndexFailed = (info: {
    index: number;
    averageItemLength: number;
  }) => {
    flatListRef.current?.scrollToOffset({
      offset: info.averageItemLength * info.index,
      animated: true,
    });
  };

  const renderCard: ListRenderItem<CardItem> = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardDesc}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Discover</Text>

      <FlatList
        ref={flatListRef}
        data={cards}
        keyExtractor={item => item.id.toString()}
        renderItem={renderCard}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
        onScrollToIndexFailed={handleScrollToIndexFailed}
      />

      {/* Bottom Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={handleButtonPress}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Go to Card 7</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MainScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginHorizontal: 16,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
  },
  cardImage: {
    width: '100%',
    height: width * 0.5,
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 15,
    color: '#555',
    lineHeight: 20,
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#4a90e2',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    shadowColor: '#4a90e2',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 6,
    width: width * 0.8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
