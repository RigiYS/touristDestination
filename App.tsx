import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; 

const { width } = Dimensions.get('window');

const App = () => {
  const [quantity, setQuantity] = useState(1);
  const pricePerUnit = 10000;

  const handleIncrease = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const totalAmount = quantity * pricePerUnit;

  const ReviewCard = ({ name, initials, reviewText, style }) => (
    <View style={[styles.reviewCard, style]}>
      <View style={styles.reviewHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <Text style={styles.reviewerName}>By {name}</Text>
      </View>
      <Text style={styles.reviewText}>{reviewText}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1579782520336-d44a2c270d4c?q=80&w=1780&auto=format&fit=crop',
            }}
            style={styles.headerImage}
          />
          <View style={styles.headerOverlay} />

          <TouchableOpacity style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>

          <View style={styles.temperatureContainer}>
            <Icon name="cloudy-outline" size={18} color="#333" style={styles.temperatureIcon} />
            <Text style={styles.temperatureText}>18°C</Text>
          </View>

          <View style={styles.headerContent}>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={16} color="#FFD700" style={styles.starIcon} />
              <Text style={styles.ratingText}>4.9</Text>
            </View>
            <Text style={styles.headerTitle}>Gunung Rinjani</Text>
            <Text style={styles.headerDescription}>
              Jelajahi puncak tertinggi kedua di Indonesia. Saksikan Danau Segara
              Anak yang menakjubkan dan rasakan petualangan pendakian yang tak
              terlupakan di Lombok!
            </Text>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <View style={styles.titleSection}>
            <View style={styles.flagContainer}>
              <View style={styles.flagCircle}>
                <View style={styles.flagTop} />
                <View style={styles.flagBottom} />
              </View>
            </View>
            <Text style={styles.mainTitle}>
              Tantang Diri di Puncak Rinjani
            </Text>
          </View>

          <View style={styles.reviewSection}>
            <ReviewCard 
              name="Fajar Climber" 
              initials="F" 
              reviewText="Jalur Sembalun menantang, tapi pemandangan kawahnya luar biasa! Harus coba mendaki sebelum matahari terbit!"
            />
            <ReviewCard 
              name="Siti Hiker" 
              initials="S" 
              reviewText="Sangat terawat. Pemandu lokal sangat membantu dan profesional."
              style={styles.stackedReviewCard} 
            />

            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.recommendationSection}>
            <Text style={styles.sectionTitle}>Paket Trekking Populer</Text>
            
            <View style={styles.recommendationCard}>
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1544253303-33924e23c880?q=80&w=1780&auto=format&fit=crop',
                }}
                style={styles.recommendationImage}
              />
              <View style={styles.recommendationContent}>
                <Text style={styles.recommendationTitle}>
                  3D2N Rinjani Summit & Lake
                </Text>
                <Text style={styles.recommendationSubtitle}>
                  Start dari Sembalun/Senaru
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View style={{ height: 160 }} /> 
      </ScrollView>

      <View style={styles.bottomContainerNew}>
        
        <View style={styles.bookingDetailsBar}>
          
          <View style={styles.quantityControlsNew}>
            <TouchableOpacity style={styles.controlButtonOrangeNew} onPress={handleDecrease}>
              <Icon name="remove-outline" size={24} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.quantityTextNew}>{quantity}</Text>
            <TouchableOpacity style={styles.controlButtonOrangeNew} onPress={handleIncrease}>
              <Icon name="add-outline" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.priceContainerNew}>
            <Text style={styles.priceLabelNew}>Total Biaya</Text>
            <Text style={styles.priceAmountNew}>
              ${totalAmount.toLocaleString()}
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.bookButtonFull} onPress={() => { /* Handle Booking */ }}>
          <Text style={styles.bookButtonText}>Book Now</Text>
        </TouchableOpacity>
        
        <View style={styles.safeAreaPadding} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', 
  },
  scrollView: {
    flex: 1,
  },
  headerContainer: {
    height: 380,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  temperatureContainer: {
    position: 'absolute',
    top: 50,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    zIndex: 10,
  },
  temperatureIcon: {
    marginRight: 4,
  },
  temperatureText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  headerContent: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  starIcon: {
    marginRight: 4,
  },
  ratingText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerDescription: {
    color: '#FFF',
    fontSize: 13,
    lineHeight: 18,
    opacity: 0.9,
  },
  contentContainer: {
    backgroundColor: '#FDFDFD',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  flagContainer: {
    marginRight: 12,
  },
  flagCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  flagTop: {
    height: 14,
    backgroundColor: '#FF0000',
  },
  flagBottom: {
    height: 14,
    backgroundColor: '#FFFFFF',
  },
  mainTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  reviewSection: {
    marginBottom: 24,
    paddingBottom: 10,
  },
  reviewCard: {
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  stackedReviewCard: {
    position: 'absolute', 
    width: '95%',
    left: '2.5%',
    top: 50, 
    backgroundColor: '#F8F8F8',
    opacity: 0.7,
    zIndex: -1, 
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  reviewerName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  reviewText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  viewAllButton: {
    alignSelf: 'center', 
    backgroundColor: '#E0E0E0',
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderRadius: 25,
    marginTop: 20,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  recommendationSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  recommendationCard: {
    flexDirection: 'row',
    backgroundColor: '#EAEAEA', 
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
  },
  recommendationImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10,
  },
  recommendationContent: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  recommendationSubtitle: {
    fontSize: 12,
    color: '#666',
  },
  bottomContainerNew: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#262626',
    paddingHorizontal: 20,
    paddingTop: 15,
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20,
  },
  bookingDetailsBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  quantityControlsNew: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlButtonOrangeNew: {
    width: 48, 
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  quantityTextNew: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginRight: 20, 
    minWidth: 20,
    textAlign: 'center',
  },
  priceContainerNew: {
    alignItems: 'flex-end',
  },
  priceLabelNew: {
    fontSize: 12,
    color: '#A0A0A0',
    marginBottom: 2,
  },
  priceAmountNew: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
  },
  bookButtonFull: {
    backgroundColor: '#FF6B35',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
  },
  bookButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  safeAreaPadding: {
    height: 35, 
    backgroundColor: 'transparent',
  }
});

export default App;