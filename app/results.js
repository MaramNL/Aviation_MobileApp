import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, StatusBar, Modal, Platform } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const INITIAL_FLIGHTS = [
  { id: '1', airline: 'Lufthansa Airlines', timeDep: '09:15', timeArr: '06:00', price: 450, durationStr: '13h 45m', durationMin: 825, from: 'TUN', to: 'CDG' },
  { id: '2', airline: 'Emirates', timeDep: '12:15', timeArr: '14:17', price: 820, durationStr: '12h 27m', durationMin: 747, from: 'TUN', to: 'DXB' },
  { id: '3', airline: 'Turkish Airlines', timeDep: '05:30', timeArr: '08:45', price: 390, durationStr: '3h 15m', durationMin: 195, from: 'TUN', to: 'IST' },
];

export default function Results() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [flights, setFlights] = useState(INITIAL_FLIGHTS);
  const [showFilter, setShowFilter] = useState(false);
  const [activeFilter, setActiveFilter] = useState('cheap');

  const applyFilter = (type) => {
    let sortedFlights = [...flights];
    if (type === 'cheap') sortedFlights.sort((a, b) => a.price - b.price);
    else if (type === 'fast') sortedFlights.sort((a, b) => a.durationMin - b.durationMin);
    setFlights(sortedFlights);
    setActiveFilter(type);
    setShowFilter(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Stack.Screen options={{ headerShown: false }} />

      <TouchableOpacity style={styles.floatingBack} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#FFF" />
      </TouchableOpacity>

      <View style={styles.headerBar}>
        <View style={{flex: 1, marginLeft: 50}}>
          <Text style={styles.routeText}>{params.origin} ➔ {params.destination}</Text>
          <Text style={styles.dateSubtext}>{params.travelDate}</Text>
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => setShowFilter(true)}>
          <Ionicons name="options-outline" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={flights}
        contentContainerStyle={{ padding: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => router.push({ pathname: '/details', params: { ...params, ...item } })}>
            <View style={styles.cardTop}>
              <View style={styles.airlineBadge}><Text style={styles.airlineName}>{item.airline}</Text></View>
              {activeFilter === 'fast' ? (
                <View style={styles.timeBadge}><Text style={styles.highlightTextWhite}>{item.durationStr}</Text></View>
              ) : (
                <Text style={styles.priceText}>${item.price}</Text>
              )}
            </View>
            <View style={styles.routeRow}>
              <View><Text style={styles.timeText}>{item.timeDep}</Text><Text style={styles.cityText}>{item.from}</Text></View>
              <View style={styles.pathContainer}><Text style={styles.subText}>{activeFilter === 'fast' ? `$${item.price}` : item.durationStr}</Text><View style={styles.line} /><Ionicons name="airplane" size={16} color="#6C5CE7" /></View>
              <View style={{ alignItems: 'flex-end' }}><Text style={styles.timeText}>{item.timeArr}</Text><Text style={styles.cityText}>{item.to}</Text></View>
            </View>
          </TouchableOpacity>
        )}
      />

      <Modal visible={showFilter} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.filterSheet}>
            <TouchableOpacity style={[styles.option, activeFilter === 'cheap' && styles.active]} onPress={() => applyFilter('cheap')}>
              <Text style={[styles.optionText, activeFilter === 'cheap' && {color: '#FFF'}]}>Cheapest Price</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.option, activeFilter === 'fast' && styles.active]} onPress={() => applyFilter('fast')}>
              <Text style={[styles.optionText, activeFilter === 'fast' && {color: '#FFF'}]}>Shortest Flight</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowFilter(false)} style={{marginTop: 10, alignItems: 'center'}}><Text style={{color: '#6C5CE7', fontWeight: 'bold'}}>Close</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0C0F2F', paddingTop: 50 },
  floatingBack: { position: 'absolute', top: 55, left: 20, zIndex: 10, padding: 10, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20 },
  headerBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  routeText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  dateSubtext: { color: 'rgba(255,255,255,0.5)', fontSize: 12 },
  filterBtn: { backgroundColor: '#6C5CE7', padding: 10, borderRadius: 12 },
  card: { backgroundColor: '#FFF', borderRadius: 25, padding: 20, marginBottom: 15 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  airlineBadge: { backgroundColor: '#F0EEFF', padding: 8, borderRadius: 10 },
  airlineName: { fontWeight: 'bold', fontSize: 12 },
  priceText: { color: '#6C5CE7', fontSize: 20, fontWeight: 'bold' },
  timeBadge: { backgroundColor: '#E056FD', padding: 8, borderRadius: 10 },
  highlightTextWhite: { color: '#FFF', fontWeight: 'bold' },
  routeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  timeText: { fontSize: 18, fontWeight: 'bold' },
  cityText: { color: '#888', fontSize: 12 },
  pathContainer: { flex: 1, alignItems: 'center', marginHorizontal: 10 },
  line: { width: '100%', height: 1, backgroundColor: '#EEE', position: 'absolute', top: 12 },
  subText: { fontSize: 10, color: '#AAA', marginBottom: 10 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  filterSheet: { backgroundColor: '#FFF', padding: 30, borderTopLeftRadius: 35, borderTopRightRadius: 35 },
  option: { padding: 20, backgroundColor: '#F8F9FA', borderRadius: 18, marginBottom: 10 },
  active: { backgroundColor: '#6C5CE7' },
  optionText: { textAlign: 'center', fontWeight: 'bold' }
});