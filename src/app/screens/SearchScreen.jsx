import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput, ScrollView, Modal, Linking, Dimensions } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, runOnJS } from 'react-native-reanimated';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;

const ALL_SUGGESTIONS = [
  {
    id: '1',
    price: '£15',
    shippingFee: '£3.15',
    title: 'Nothing Faster Hoodie - Indigo',
    brand: 'Indigo',
    brandUrl: 'https://indigo.com',
    preLoved: true,
    image: require('../../../assets/blue.png'),
    ratings: { material: 'good', supplyChain: 'good', ethics: 'okay', price: 'good' },
    reasoning: [
      { label: 'Material', verdict: 'good', evidence: 'Made from 80% recycled cotton, verified by Indigo\'s supplier audit.', link: 'https://indigo.com/sustainability' },
      { label: 'Supply Chain', verdict: 'good', evidence: 'Manufactured in a Fair Wear certified facility.', link: 'https://indigo.com/factories' },
      { label: 'Ethics', verdict: 'okay', evidence: 'No living wage guarantee published for this specific line.', link: 'https://indigo.com/ethics' },
      { label: 'Price', verdict: 'good', evidence: 'Priced below the £20 average for similar pre-loved hoodies this week.', link: 'https://indigo.com/pricing' },
    ],
  },
  {
    id: '2',
    price: '£25',
    shippingFee: '£3.15',
    title: 'Represent Pegasus Zip Through Hoodie - Indigo',
    brand: 'Indigo',
    brandUrl: 'https://indigo.com',
    preLoved: false,
    image: require('../../../assets/light_blue.png'),
    ratings: { material: 'good', giveBack: 'good', supplyChain: 'good', price: 'okay' },
    reasoning: [
      { label: 'Material', verdict: 'good', evidence: 'Heavyweight 400gsm cotton blend, holds shape after washing.', link: 'https://indigo.com/materials' },
      { label: 'Give Back Philosophy', verdict: 'good', evidence: 'Indigo donates 1% of this line\'s revenue to textile recycling programs.', link: 'https://indigo.com/giveback' },
      { label: 'Supply Chain', verdict: 'good', evidence: 'Traceable to a single mill in Portugal.', link: 'https://indigo.com/supply-chain' },
      { label: 'Price', verdict: 'okay', evidence: 'Mid-range for a zip-through of this weight.', link: 'https://indigo.com/pricing' },
    ],
  },
  {
    id: '3',
    price: '£30',
    shippingFee: '£3.15',
    title: 'Roll the Dice Hoodie | Black Pink - TheClothingCulture',
    brand: 'TheClothingCulture',
    brandUrl: 'https://theclothingculture.com',
    preLoved: false,
    image: require('../../../assets/black.png'),
    ratings: { ethics: 'okay', giveBack: 'unknown', supplyChain: 'good', price: 'okay' },
    reasoning: [
      { label: 'Ethics', verdict: 'okay', evidence: 'Brand discloses factory locations but not wage data.', link: 'https://theclothingculture.com/ethics' },
      { label: 'Give Back Philosophy', verdict: 'unknown', evidence: 'No published give-back program found for this brand.', link: 'https://theclothingculture.com' },
      { label: 'Supply Chain', verdict: 'good', evidence: 'Single-factory production, listed on brand\'s transparency page.', link: 'https://theclothingculture.com/transparency' },
      { label: 'Price', verdict: 'okay', evidence: 'In line with similar graphic hoodies from comparable streetwear brands.', link: 'https://theclothingculture.com/pricing' },
    ],
  },
  {
    id: '4',
    price: '£22',
    shippingFee: '£3.15',
    title: 'Coastal Fade Zip Hoodie - Driftwood Co.',
    brand: 'Driftwood Co.',
    brandUrl: 'https://driftwoodco.com',
    preLoved: true,
    image: require('../../../assets/pink.png'),
    ratings: { material: 'good', supplyChain: 'okay', ethics: 'good', price: 'good' },
    reasoning: [
      { label: 'Material', verdict: 'good', evidence: 'Organic cotton fleece, GOTS certified.', link: 'https://driftwoodco.com/materials' },
      { label: 'Supply Chain', verdict: 'okay', evidence: 'Multi-factory sourcing, partial traceability published.', link: 'https://driftwoodco.com/supply-chain' },
      { label: 'Ethics', verdict: 'good', evidence: 'Living wage commitment verified by a third-party audit in 2025.', link: 'https://driftwoodco.com/ethics' },
      { label: 'Price', verdict: 'good', evidence: 'Below average for organic-certified pre-loved hoodies.', link: 'https://driftwoodco.com/pricing' },
    ],
  },
];

const VERDICT_COLOR = {
  good: '#5FB36A',
  okay: '#E0A227',
  unknown: '#B0B0B0',
};

const ratingLabel = (key) => {
  switch (key) {
    case 'material':
      return 'Material';
    case 'supplyChain':
      return 'Supply Chain';
    case 'ethics':
      return 'Ethics';
    case 'giveBack':
      return 'Give Back Philosophy';
    case 'price':
      return 'Price';
    default:
      return key;
  }
};

const SwipeCard = ({ item, onReject, onAccept, onInfoPress, onTitlePress, liked }) => {
  const translateX = useSharedValue(0);

  const finishReject = () => onReject(item.id);
  const finishAccept = () => onAccept(item.id);

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
    })
    .onEnd((event) => {
      if (event.translationX > SWIPE_THRESHOLD) {
        // Swiped right — accept
        translateX.value = withSpring(0);
        runOnJS(finishAccept)();
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        // Swiped left — reject
        translateX.value = withTiming(-SCREEN_WIDTH * 1.5, { duration: 220 }, () => {
          runOnJS(finishReject)();
        });
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { rotate: `${translateX.value / 20}deg` },
    ],
  }));

  // Thumbs-down badge 
  const dislikeBadgeStyle = useAnimatedStyle(() => {
    const progress = translateX.value < 0
      ? Math.min(-translateX.value / SWIPE_THRESHOLD, 1)
      : 0;
    return {
      opacity: progress,
      transform: [{ scale: 0.7 + progress * 0.3 }],
    };
  });

  // Thumbs-up badge 
  const likeBadgeStyle = useAnimatedStyle(() => {
    const progress = translateX.value > 0
      ? Math.min(translateX.value / SWIPE_THRESHOLD, 1)
      : 0;
    return {
      opacity: progress,
      transform: [{ scale: 0.7 + progress * 0.3 }],
    };
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Image source={item.image} style={styles.cardImage} resizeMode="cover" />

        {/* Price badge*/}
        <View style={styles.priceBadge}>
          <Text style={styles.priceBadgeText}>{item.price}</Text>
        </View>

        <View style={styles.cardBody}>
          <TouchableOpacity onPress={() => onTitlePress(item.brandUrl)}>
            <Text style={styles.cardTitle}>{item.title}</Text>
          </TouchableOpacity>

          {item.preLoved && (
            <View style={styles.preLovedRow}>
              <AntDesign name="heart" size={14} color="#3B7A4A" />
              <Text style={styles.preLovedText}>Pre-loved</Text>
            </View>
          )}

          <View style={styles.divider} />

          <View style={styles.ratingGrid}>
            {Object.entries(item.ratings).map(([key, verdict]) => (
              <View key={key} style={styles.ratingRow}>
                <View style={[styles.dot, { backgroundColor: VERDICT_COLOR[verdict] }]} />
                <Text style={styles.ratingLabel}>{ratingLabel(key)}</Text>
              </View>
            ))}
            </View>

          <Text style={styles.shippingText}>+ {item.shippingFee} shipping</Text>
        </View>

        <TouchableOpacity style={styles.infoArrow} onPress={() => onInfoPress(item)}>
          <AntDesign name="arrow-right" size={20} color="#A6AEB3" />
        </TouchableOpacity>

        {liked && (
          <View style={styles.likedBadge}>
            <AntDesign name="check" size={12} color="#fff" />
          </View>
        )}

        {/* Swipe feedback badges*/}
        <Animated.View
          style={[styles.dislikeBadge, dislikeBadgeStyle]}
          pointerEvents="none"
        >
          <AntDesign name="dislike1" size={26} color="#fff" />
        </Animated.View>

        <Animated.View
          style={[styles.likeBadge, likeBadgeStyle]}
          pointerEvents="none"
        >
          <AntDesign name="like1" size={26} color="#fff" />
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
};

const SearchScreen = () => {
  const [queue, setQueue] = useState(ALL_SUGGESTIONS);
  const nextIdRef = useRef(5);
  const [likedIds, setLikedIds] = useState([]);
  const [infoCard, setInfoCard] = useState(null);
  const [query, setQuery] = useState('');

  const handleReject = (id) => {
    setQueue((current) => {
      const remaining = current.filter((item) => item.id !== id);
      const reserve = ALL_SUGGESTIONS[(nextIdRef.current - 1) % ALL_SUGGESTIONS.length];
      nextIdRef.current += 1;
      return [...remaining, { ...reserve, id: `${reserve.id}-r-${nextIdRef.current}` }];
    });
    // TODO: feed this rejection back into the A.I model as a negative signal.
  };

  const handleAccept = (id) => {
    setLikedIds((current) => (current.includes(id) ? current : [...current, id]));
    // TODO: feed this acceptance back into the A.I model as a positive signal.
  };

  const openLink = (url) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.maincontainer}>
      {/* Header*/}
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backArrow}>
          <AntDesign name="arrow-left" size={22} color="#F0935A" />
        </TouchableOpacity>
        <Text style={styles.headerWordmark}>BAMBU</Text>
        <View style={styles.backArrowSpacer} />
      </View>

      {/* A.I Search Bar */}
      <View style={styles.searchBarContainer}>
        <TextInput
          placeholder="Search Bambu"
          placeholderTextColor="#9AA5AC"
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          multiline
        />
        <Ionicons name="search" size={20} color="#7D8C97" style={styles.searchIcon} />
      </View>

      <ScrollView
        style={styles.cardList}
        contentContainerStyle={styles.cardListContent}
        showsVerticalScrollIndicator={false}
      >
        {queue.map((item) => (
          <SwipeCard
            key={item.id}
            item={item}
            onReject={handleReject}
            onAccept={handleAccept}
            onInfoPress={setInfoCard}
            onTitlePress={openLink}
            liked={likedIds.includes(item.id)}
          />
        ))}
      </ScrollView>

      {/* A.I reasoning modal — opens when the arrow is tapped */}
      <Modal
        visible={!!infoCard}
        transparent
        animationType="fade"
        onRequestClose={() => setInfoCard(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Why these ratings?</Text>
              <TouchableOpacity onPress={() => setInfoCard(null)}>
                <AntDesign name="close" size={20} color="#546A7B" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              {infoCard?.reasoning.map((reason) => (
                <View key={reason.label} style={styles.reasonBlock}>
                  <View style={styles.reasonHeader}>
                    <View
                      style={[styles.dot, { backgroundColor: VERDICT_COLOR[reason.verdict] }]}
                    />
                    <Text style={styles.reasonLabel}>{reason.label}</Text>
                  </View>
                  <Text style={styles.reasonEvidence}>{reason.evidence}</Text>
                  <TouchableOpacity onPress={() => openLink(reason.link)}>
                    <Text style={styles.reasonLink}>Confirm this for yourself →</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
    backgroundColor: '#FFF3E4',
    paddingTop: 40,
  },

  headerBar: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: 60,
  paddingHorizontal: 20,
},

backArrow: {
  width: 30,
  alignItems: 'flex-start',
},

backArrowSpacer: {
  width: 30,
},

headerWordmark: {
  fontSize: 22,
  fontWeight: 'bold',
  letterSpacing: 2,
  color: '#1F2A30',
  fontFamily: 'monospace',
},

  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F6F7',
    borderRadius: 16,
    borderColor: '#E2E6E8',
    borderWidth: 1,
    marginHorizontal: 20,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#3B4750',
    outlineStyle: 'none',
  },

  searchIcon: {
    marginLeft: 8,
  },

  cardList: {
    flex: 1,
    marginTop: 16,
  },

  cardListContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 20,
    borderColor: '#ECEFF1',
    borderWidth: 1,
    padding: 16,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  cardImage: {
    width: 110,
    height: 110,
    borderRadius: 14,
    backgroundColor: '#F4F6F7',
  },

  priceBadge: {
    position: 'absolute',
    top: 10,
    left: 96,
    backgroundColor: '#fff',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 3,
  },

  priceBadgeText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#3B4750',
  },

  cardBody: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2A30',
    marginBottom: 6,
  },

  preLovedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  preLovedText: {
    fontSize: 13,
    color: '#5C6770',
    marginLeft: 6,
  },

  divider: {
    height: 1,
    backgroundColor: '#EEF1F2',
    marginBottom: 10,
    width: '85%',
  },

  ratingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: 8,
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },

  ratingLabel: {
    fontSize: 13,
    color: '#3B4750',
  },

  shippingText: {
  fontSize: 12,
  color: '#9AA5AC',
  marginTop: 4,
  },

  infoArrow: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },

  likedBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#5FB36A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  dislikeBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D93C3C',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-12deg' }],
  },

  likeBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#5FB36A',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '12deg' }],
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  modalCard: {
    width: '100%',
    maxHeight: '70%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
  },

  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#3B4750',
  },

  modalBody: {
    marginTop: 4,
  },

  reasonBlock: {
    marginBottom: 16,
  },

  reasonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },

  reasonLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B4750',
  },

  reasonEvidence: {
    fontSize: 13,
    color: '#7D8C97',
    lineHeight: 18,
  },

  reasonLink: {
    fontSize: 12,
    color: '#546A7B',
    fontWeight: '600',
    marginTop: 4,
  },
});

