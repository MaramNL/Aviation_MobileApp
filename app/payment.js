import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Payment() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); 
  const [cin, setCin] = useState('');
  const [card, setCard] = useState('');
  
  // State to control toast visibility
  const [showToast, setShowToast] = useState(false);

  const handleValidation = () => {
    if (!name.trim() || !email.trim() || !cin.trim() || !card.trim()) {
      Alert.alert("Required Fields", "Please complete all fields.");
      return;
    }
    
    if (!email.includes('@')) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    // Show the custom success toast
    setShowToast(true);

    // Stay on page for 2 seconds to show the toast, then move to ticket
    setTimeout(() => {
      setShowToast(false);
      router.push({ 
        pathname: '/ticket', 
        params: { ...params, passengerName: name, cin: cin, email: email } 
      });
    }, 2000);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1}}>
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        
        {/* --- DYNAMIC TOAST (MATCHING YOUR IMAGE) --- */}
        {showToast && (
          <View style={styles.toastContainer}>
            <View style={styles.toastCard}>
              <View style={styles.leftAccent} />
              <Ionicons name="checkmark-circle" size={32} color="#66BB6A" />
              <Text style={styles.toastText}>Payment processed successfully.</Text>
            </View>
          </View>
        )}

        <TouchableOpacity style={styles.floatingBack} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <Text style={styles.headerTitle}>Checkout</Text>

          <View style={styles.paymentCard}>
            <Text style={styles.sectionTitle}>Passenger Info</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>FULL NAME</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="person-outline" size={20} color="#6C5CE7" />
                <TextInput style={styles.input} placeholder="Maram Aviation" value={name} onChangeText={setName} />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>EMAIL ADDRESS</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="mail-outline" size={20} color="#6C5CE7" />
                <TextInput 
                  style={styles.input} 
                  placeholder="example@mail.com" 
                  value={email} 
                  onChangeText={setEmail} 
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>CIN / PASSPORT</Text>
              <View style={styles.inputContainer}>
                <Ionicons name="card-outline" size={20} color="#6C5CE7" />
                <TextInput style={styles.input} placeholder="01234567" keyboardType="numeric" value={cin} onChangeText={setCin} />
              </View>
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Credit Card</Text>
            <View style={styles.inputContainer}>
              <MaterialCommunityIcons name="credit-card-outline" size={20} color="#E056FD" />
              <TextInput style={styles.input} placeholder="XXXX XXXX XXXX XXXX" keyboardType="numeric" maxLength={16} value={card} onChangeText={setCard} />
            </View>

            <View style={styles.totalBox}>
              <View>
                <Text style={styles.totalLabel}>Grand Total</Text>
                <Text style={styles.cabinLabel}>{params.cabin} Class Included</Text>
              </View>
              <Text style={styles.totalPrice}>${params.finalPrice}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.confirmBtn} onPress={handleValidation}>
            <Ionicons name="lock-closed" size={18} color="#FFF" style={{marginRight: 10}} />
            <Text style={styles.confirmText}>Pay & Get Ticket</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0C0F2F' },
  
  // --- TOAST STYLES MATCHING YOUR IMAGE ---
  toastContainer: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    zIndex: 999,
  },
  toastCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    overflow: 'hidden', // Ensures the left accent stays inside
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  leftAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 6,
    backgroundColor: '#66BB6A', // The green line on the left
  },
  toastText: {
    marginLeft: 15,
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },

  floatingBack: { position: 'absolute', top: 50, left: 20, zIndex: 10, padding: 10, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20 },
  content: { padding: 25, paddingTop: 100 },
  headerTitle: { color: '#FFF', fontSize: 28, fontWeight: 'bold', marginBottom: 25 },
  paymentCard: { backgroundColor: '#FFF', borderRadius: 30, padding: 25, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#0C0F2F', marginBottom: 15 },
  inputGroup: { marginBottom: 15 },
  inputLabel: { fontSize: 10, color: '#AAA', fontWeight: 'bold', marginBottom: 5 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', borderRadius: 15, paddingHorizontal: 15, borderWidth: 1, borderColor: '#EEE' },
  input: { flex: 1, padding: 15, fontSize: 14, color: '#333' },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 20 },
  totalBox: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  totalLabel: { fontSize: 16, color: '#888' },
  cabinLabel: { fontSize: 10, color: '#AAA', marginTop: 2 },
  totalPrice: { fontSize: 26, fontWeight: 'bold', color: '#6C5CE7' },
  confirmBtn: { backgroundColor: '#E056FD', padding: 20, borderRadius: 20, marginTop: 30, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  confirmText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' }
});