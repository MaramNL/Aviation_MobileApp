import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SeatSelection() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [isBusiness, setIsBusiness] = useState(false);

  const businessRows = [1, 2];
  const economyRows = [3, 4, 5, 6, 7, 8, 9, 10];
  const occupied = ['2B', '5A', '8D'];

  const handleSeatSelect = (id, type) => {
    setSelectedSeat(id);
    setIsBusiness(type === 'business');
  };

  const renderSeat = (row, col, type) => {
    const id = `${row}${col}`;
    const isOcc = occupied.includes(id);
    const isSel = selectedSeat === id;

    return (
      <TouchableOpacity 
        key={id} 
        disabled={isOcc}
        onPress={() => handleSeatSelect(id, type)}
        style={[
          styles.seat, 
          type === 'business' ? styles.seatBusiness : styles.seatEconomy,
          isOcc && styles.seatOcc, 
          isSel && styles.seatSel,
          col === 'B' && { marginRight: type === 'business' ? 60 : 40 }
        ]}
      >
        <Text style={[styles.seatText, (isSel || isOcc) && {color: '#FFF'}]}>{col}</Text>
      </TouchableOpacity>
    );
  };

  const finalPrice = isBusiness ? parseFloat(params.price) + 150 : parseFloat(params.price);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      
      <TouchableOpacity style={styles.floatingBack} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#FFF" />
      </TouchableOpacity>

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Select Your Seat</Text>
          <View style={styles.classInfo}>
            <View style={styles.badgeBus}><Text style={styles.badgeText}>Business +$150</Text></View>
            <View style={styles.badgeEco}><Text style={styles.badgeText}>Economy +$0</Text></View>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.planeWrapper}>
          <View style={styles.cockpit}><View style={styles.window} /><View style={styles.window} /></View>

          <View style={styles.fuselage}>
            <Text style={styles.sectionLabel}>BUSINESS CLASS</Text>
            {businessRows.map(r => (
              <View key={r} style={styles.seatRow}>
                <Text style={styles.rowNum}>{r}</Text>
                {['A', 'B'].map(c => renderSeat(r, c, 'business'))}
              </View>
            ))}

            <View style={styles.cabinDivider}><Text style={styles.dividerText}>Main Cabin</Text></View>

            {economyRows.map(r => (
              <View key={r} style={styles.seatRow}>
                <Text style={styles.rowNum}>{r}</Text>
                {['A', 'B', 'C', 'D'].map(c => renderSeat(r, c, 'economy'))}
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <View>
            <Text style={styles.footerLabel}>Total for Seat {selectedSeat || '--'}</Text>
            <Text style={styles.footerVal}>${finalPrice}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.nextBtn, !selectedSeat && {backgroundColor: '#444'}]}
            disabled={!selectedSeat}
            onPress={() => router.push({ 
                pathname: '/payment', 
                params: { ...params, seat: selectedSeat, finalPrice: finalPrice, cabin: isBusiness ? 'Business' : 'Economy' } 
            })}
          >
            <Text style={styles.nextText}>Payment</Text>
            <Ionicons name="chevron-forward" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0C0F2F' },
  safeArea: { flex: 1 },
  
  floatingBack: { 
    position: 'absolute', 
    top: Platform.OS === 'ios' ? 60 : 40, 
    left: 20, 
    zIndex: 10, 
    padding: 10, 
    backgroundColor: 'rgba(255,255,255,0.1)', 
    borderRadius: 20 
  },
  header: { 
    alignItems: 'center', 
    marginTop: Platform.OS === 'ios' ? 40 : 60, 
    marginBottom: 20 
  },
  headerTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold' },
  classInfo: { flexDirection: 'row', marginTop: 12 },
  badgeBus: { backgroundColor: '#E056FD', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, marginRight: 10 },
  badgeEco: { backgroundColor: '#6C5CE7', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10 },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },
  
  planeWrapper: { alignItems: 'center', paddingBottom: 150 },
  cockpit: { width: 160, height: 70, backgroundColor: '#161942', borderTopLeftRadius: 80, borderTopRightRadius: 80, flexDirection: 'row', justifyContent: 'center', paddingTop: 20, marginBottom: 5 },
  window: { width: 35, height: 18, backgroundColor: '#2A2E5D', borderRadius: 4, marginHorizontal: 8 },
  fuselage: { backgroundColor: '#161942', padding: 25, borderRadius: 40, alignItems: 'center' },
  
  sectionLabel: { color: '#E056FD', fontSize: 10, fontWeight: 'bold', marginBottom: 15, letterSpacing: 2 },
  cabinDivider: { width: '100%', height: 30, justifyContent: 'center', alignItems: 'center', marginVertical: 20, borderTopWidth: 1, borderBottomWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  dividerText: { color: '#444', fontSize: 9, fontWeight: 'bold' },

  seatRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  rowNum: { color: '#444', width: 25, fontSize: 12, fontWeight: 'bold' },
  seat: { borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginHorizontal: 5 },
  seatBusiness: { width: 55, height: 55, backgroundColor: '#312651', borderWidth: 1, borderColor: '#E056FD' },
  seatEconomy: { width: 42, height: 42, backgroundColor: '#2A2E5D' },
  seatOcc: { backgroundColor: '#0C0F2F' },
  seatSel: { backgroundColor: '#FFF' },
  seatText: { color: '#6C5CE7', fontWeight: 'bold', fontSize: 12 },

  footer: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: '#1C1F4A', padding: 25, paddingBottom: Platform.OS === 'ios' ? 40 : 25, borderTopLeftRadius: 30, borderTopRightRadius: 30, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerLabel: { color: '#AAA', fontSize: 12 },
  footerVal: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  nextBtn: { backgroundColor: '#6C5CE7', paddingVertical: 15, paddingHorizontal: 25, borderRadius: 15, flexDirection: 'row', alignItems: 'center' },
  nextText: { color: '#FFF', fontWeight: 'bold', fontSize: 16, marginRight: 8 }
});