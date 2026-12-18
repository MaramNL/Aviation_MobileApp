import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Modal, TextInput } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Calendar } from 'react-native-calendars';


const COUNTRIES = [
  { id: '1', name: 'Tunisia', code: 'TUN' },
  { id: '2', name: 'Turkey', code: 'IST' },
  { id: '3', name: 'Thailand', code: 'BKK' },
  { id: '4', name: 'Taiwan', code: 'TPE' },
  { id: '5', name: 'Paris', code: 'CDG' },
  { id: '6', name: 'Dubai', code: 'DXB' },
];

export default function Search() {
  const router = useRouter();
  const today = new Date().toISOString().split('T')[0];
  
  // --- RESTORED ORIGINAL STATES ---
  const [tripType, setTripType] = useState('roundTrip'); 
  const [from, setFrom] = useState('Tunis');
  const [to, setTo] = useState('Paris');
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectingTarget, setSelectingTarget] = useState('dep'); 
  const [depDate, setDepDate] = useState(today);
  const [retDate, setRetDate] = useState(today);

  
  const [filteredFrom, setFilteredFrom] = useState([]);
  const [filteredTo, setFilteredTo] = useState([]);

  
  const handleSearchFrom = (text) => {
    setFrom(text);
    if (text.length > 0) {
      const filtered = COUNTRIES.filter(c => c.name.toLowerCase().startsWith(text.toLowerCase()));
      setFilteredFrom(filtered);
    } else { setFilteredFrom([]); }
  };

  
  const handleSearchTo = (text) => {
    setTo(text);
    if (text.length > 0) {
      const filtered = COUNTRIES.filter(c => c.name.toLowerCase().startsWith(text.toLowerCase()));
      setFilteredTo(filtered);
    } else { setFilteredTo([]); }
  };

  const handleDaySelect = (day) => {
    if (selectingTarget === 'dep') {
      setDepDate(day.dateString);
      if (new Date(day.dateString) > new Date(retDate)) setRetDate(day.dateString);
    } else { setRetDate(day.dateString); }
    setShowCalendar(false);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Maram Aviation', headerStyle: { backgroundColor: '#0C0F2F' }, headerTintColor: '#FFF' }} />
      
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        
        
        <View style={styles.tabContainer}>
          <TouchableOpacity style={[styles.tab, tripType === 'roundTrip' && styles.activeTab]} onPress={() => setTripType('roundTrip')}>
            <Text style={[styles.tabText, tripType === 'roundTrip' && styles.activeTabText]}>Round Trip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, tripType === 'oneWay' && styles.activeTab]} onPress={() => setTripType('oneWay')}>
            <Text style={[styles.tabText, tripType === 'oneWay' && styles.activeTabText]}>One Way</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.searchCard}>
          
          <Text style={styles.label}>FROM</Text>
          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons name="airplane-takeoff" size={20} color="#6C5CE7" />
            <TextInput style={styles.input} value={from} onChangeText={handleSearchFrom} />
          </View>
          {filteredFrom.length > 0 && (
            <View style={styles.suggestionBox}>
              {filteredFrom.map(item => (
                <TouchableOpacity key={item.id} style={styles.suggestionItem} onPress={() => { setFrom(item.name); setFilteredFrom([]); }}>
                  <Text style={styles.suggestionText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          
          <Text style={styles.label}>TO</Text>
          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons name="airplane-landing" size={20} color="#E056FD" />
            <TextInput style={styles.input} value={to} onChangeText={handleSearchTo} />
          </View>
          {filteredTo.length > 0 && (
            <View style={styles.suggestionBox}>
              {filteredTo.map(item => (
                <TouchableOpacity key={item.id} style={styles.suggestionItem} onPress={() => { setTo(item.name); setFilteredTo([]); }}>
                  <Text style={styles.suggestionText}>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          
          <View style={styles.row}>
            <TouchableOpacity style={{flex: 1, marginRight: tripType === 'roundTrip' ? 10 : 0}} onPress={() => { setSelectingTarget('dep'); setShowCalendar(true); }}>
              <Text style={styles.label}>DEPARTURE</Text>
              <View style={styles.dateBox}><Ionicons name="calendar-outline" size={18} color="#6C5CE7" /><Text style={styles.dateText}>{depDate}</Text></View>
            </TouchableOpacity>
            {tripType === 'roundTrip' && (
              <TouchableOpacity style={{flex: 1}} onPress={() => { setSelectingTarget('ret'); setShowCalendar(true); }}>
                <Text style={styles.label}>RETURN</Text>
                <View style={styles.dateBox}><Ionicons name="calendar-outline" size={18} color="#E056FD" /><Text style={styles.dateText}>{retDate}</Text></View>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={styles.searchBtn} onPress={() => router.push({ pathname: '/results', params: { origin: from, destination: to, travelDate: depDate, returnDate: retDate, tripType } })}>
            <Ionicons name="search" size={18} color="#FFF" style={{marginRight: 8}} />
            <Text style={styles.searchBtnText}>Search Flights</Text>
          </TouchableOpacity>
        </View>

        
        <Modal visible={showCalendar} transparent={true} animationType="fade">
          <View style={styles.modalOverlay}>
            <View style={styles.calendarCard}>
              <Calendar 
                minDate={selectingTarget === 'ret' ? depDate : today} 
                onDayPress={handleDaySelect}
                theme={{ selectedDayBackgroundColor: '#6C5CE7', todayTextColor: '#6C5CE7', arrowColor: '#6C5CE7' }}
              />
              <TouchableOpacity style={styles.closeBtn} onPress={() => setShowCalendar(false)}><Text style={styles.closeBtnText}>Cancel</Text></TouchableOpacity>
            </View>
          </View>
        </Modal>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0C0F2F' },
  content: { padding: 25 },
  tabContainer: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, padding: 5, marginBottom: 30 },
  tab: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 12 },
  activeTab: { backgroundColor: '#6C5CE7' },
  tabText: { color: 'rgba(255,255,255,0.5)', fontWeight: 'bold' },
  activeTabText: { color: '#FFF' },
  searchCard: { backgroundColor: '#FFF', borderRadius: 30, padding: 25 },
  label: { fontSize: 10, fontWeight: 'bold', color: '#AAA', marginBottom: 8, letterSpacing: 1 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 15, paddingHorizontal: 15, marginBottom: 10 },
  input: { flex: 1, padding: 15, fontSize: 16, fontWeight: 'bold', color: '#333' },
  
  // Suggestion Styles
  suggestionBox: { backgroundColor: '#F8F9FA', borderRadius: 10, marginBottom: 15, padding: 5 },
  suggestionItem: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  suggestionText: { fontWeight: 'bold', color: '#6C5CE7' },

  row: { flexDirection: 'row', marginBottom: 25, marginTop: 10 },
  dateBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', padding: 15, borderRadius: 15 },
  dateText: { marginLeft: 8, fontSize: 14, color: '#333', fontWeight: 'bold' },
  searchBtn: { backgroundColor: '#6C5CE7', padding: 20, borderRadius: 18, alignItems: 'center', flexDirection: 'row', justifyContent: 'center' },
  searchBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: 20 },
  calendarCard: { backgroundColor: '#FFF', borderRadius: 25, padding: 15 },
  closeBtn: { marginTop: 10, padding: 15, alignItems: 'center' },
  closeBtnText: { color: '#6C5CE7', fontWeight: 'bold' }
});