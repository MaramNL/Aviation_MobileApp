import React from 'react';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const COLORS = {
  navy: '#1a2a44',      
  purple: '#6C5CE7',    
  magenta: '#E056FD',   
  white: '#ffffff',
  glass: 'rgba(255, 255, 255, 0.2)' 
};

export default function Home() {
  const router = useRouter();

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        
        <ImageBackground 
          source={{ uri: 'https://surffares.com/travelguru/wp-content/uploads/2022/05/1595972233_1594320268_shutterstock_699697081.jpg' }} 
          style={styles.heroImage}
        >
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.1)', 'rgba(26, 42, 68, 0.4)']}
            style={styles.bottomOverlay}
          />

          <SafeAreaView style={styles.contentContainer}>
            <View style={styles.header}>
               <Text style={styles.logoText}>MARAM AVIATION</Text>
               <View style={[styles.logoLine, { backgroundColor: COLORS.magenta }]} />
            </View>

            <View style={styles.centerWrapper}>
              <View style={styles.glassCard}>
                <Text style={styles.kickerText}>LUXURY SKYWAYS</Text>
                
                <Text style={styles.mainTitle}>Maram Aviation</Text>
                
                <Text style={styles.description}>
                  Experience the future of travel with our vibrant and seamless booking app.
                </Text>
              </View>
            </View>

            <View style={styles.bottomWrapper}>
                <TouchableOpacity 
                  activeOpacity={0.8}
                  style={styles.buttonShadow}
                  onPress={() => router.push('./search')} 
                >
                  <LinearGradient
                    colors={[COLORS.purple, COLORS.magenta]}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={styles.buttonGradient}
                  >
                    <Text style={styles.buttonText}>Book Your Flight</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <View style={styles.footerInfo}>
                    <View style={[styles.dot, { backgroundColor: COLORS.magenta }]} />
                    <Text style={styles.footerText}>Secure & Fast Booking</Text>
                </View>
            </View>
          </SafeAreaView>
        </ImageBackground>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  heroImage: { flex: 1, width: '100%' },
  bottomOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%' },
  
  contentContainer: { flex: 1, paddingHorizontal: 20, paddingBottom: 50 },

  header: { alignItems: 'center', marginTop: 10 },
  logoText: { fontSize: 18, color: '#1a2a44', fontWeight: '900', letterSpacing: 4 },
  logoLine: { width: 35, height: 3, marginTop: 4, borderRadius: 2 },

  centerWrapper: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 35,
    borderRadius: 35,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },

  kickerText: { fontSize: 11, color: '#1a2a44', fontWeight: '800', letterSpacing: 3, marginBottom: 12 },
  mainTitle: { fontSize: 44, color: '#1a2a44', fontWeight: 'bold', textAlign: 'center', lineHeight: 50 },
  description: { fontSize: 15, color: '#1a2a44', opacity: 0.8, textAlign: 'center', marginTop: 15, fontWeight: '500' },
  
  bottomWrapper: { width: '100%' },
  
  buttonShadow: {
    borderRadius: 25,
    elevation: 5,
    shadowColor: COLORS.purple,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    overflow: 'hidden'
  },
  buttonGradient: { height: 75, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 22, fontWeight: 'bold' },

  footerInfo: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 25 },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 10 },
  footerText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});