import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Details() {
  const router = useRouter();
  const params = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      {/* زر الرجوع العائم */}
      <TouchableOpacity style={styles.floatingBack} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#FFF" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.mainTitle}>Flight Summary</Text>

        {/* بطاقة الصعود والتوقيت */}
        <View style={styles.infoCard}>
          <View style={styles.row}>
            <View>
              <Text style={styles.time}>{params.timeDep}</Text>
              <Text style={styles.city}>{params.from}</Text>
            </View>
            <View style={{alignItems: 'center'}}>
              <Text style={styles.duration}>{params.durationStr}</Text>
              <View style={styles.planeLine}>
                <View style={styles.dot} />
                <View style={styles.line} />
                <MaterialCommunityIcons name="airplane" size={20} color="#6C5CE7" />
                <View style={styles.line} />
                <View style={styles.dot} />
              </View>
              <Text style={styles.direct}>Non-stop</Text>
            </View>
            <View style={{alignItems: 'flex-end'}}>
              <Text style={styles.time}>{params.timeArr}</Text>
              <Text style={styles.city}>{params.to}</Text>
            </View>
          </View>
        </View>

        {/* قسم المميزات الإضافية */}
        <View style={styles.amenitiesGrid}>
          <View style={styles.amenityBox}>
            <MaterialCommunityIcons name="bag-checked" size={24} color="#E056FD" />
            <Text style={styles.amenityLabel}>Baggage</Text>
            <Text style={styles.amenityVal}>30kg + 7kg</Text>
          </View>
          <View style={styles.amenityBox}>
            <MaterialCommunityIcons name="silverware-fork-knife" size={24} color="#E056FD" />
            <Text style={styles.amenityLabel}>Meal</Text>
            <Text style={styles.amenityVal}>Included</Text>
          </View>
          <View style={styles.amenityBox}>
            <MaterialCommunityIcons name="wifi" size={24} color="#E056FD" />
            <Text style={styles.amenityLabel}>Wi-Fi</Text>
            <Text style={styles.amenityVal}>Premium</Text>
          </View>
        </View>

        {/* تفاصيل الطيران والدعم */}
        <View style={styles.supportCard}>
          <View style={styles.supportRow}>
            <Ionicons name="airplane-outline" size={20} color="#FFF" />
            <Text style={styles.supportText}>Aircraft: Airbus A350-900</Text>
          </View>
          <View style={styles.supportRow}>
            <Ionicons name="headset-outline" size={20} color="#FFF" />
            <Text style={styles.supportText}>Support: +216 71 000 000</Text>
          </View>
          <View style={styles.supportRow}>
            <Ionicons name="location-outline" size={20} color="#FFF" />
            <Text style={styles.supportText}>Terminal 2, Gate B-14</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.nextBtn} onPress={() => router.push({ pathname: '/seats', params: params })}>
          <Text style={styles.nextBtnText}>Select Your Seat</Text>
          <Ionicons name="chevron-forward" size={20} color="#FFF" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0C0F2F' },
  floatingBack: { position: 'absolute', top: 50, left: 20, zIndex: 10, padding: 10, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20 },
  scrollContent: { padding: 25, paddingTop: 100 },
  mainTitle: { color: '#FFF', fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  infoCard: { backgroundColor: '#FFF', borderRadius: 30, padding: 25, marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  time: { fontSize: 24, fontWeight: 'bold', color: '#000' },
  city: { color: '#888', fontSize: 14, marginTop: 4 },
  duration: { fontSize: 12, color: '#AAA', marginBottom: 5 },
  planeLine: { flexDirection: 'row', alignItems: 'center' },
  line: { width: 30, height: 1, backgroundColor: '#EEE', marginHorizontal: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#EEE' },
  direct: { fontSize: 10, color: '#4CAF50', marginTop: 5, fontWeight: 'bold' },
  amenitiesGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  amenityBox: { backgroundColor: 'rgba(255,255,255,0.05)', flex: 1, marginHorizontal: 5, borderRadius: 20, padding: 15, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  amenityLabel: { color: '#AAA', fontSize: 10, marginTop: 8 },
  amenityVal: { color: '#FFF', fontSize: 12, fontWeight: 'bold', marginTop: 2 },
  supportCard: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 25, padding: 20, marginBottom: 30 },
  supportRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  supportText: { color: '#DDD', marginLeft: 12, fontSize: 14 },
  nextBtn: { backgroundColor: '#6C5CE7', padding: 20, borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  nextBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginRight: 10 }
});