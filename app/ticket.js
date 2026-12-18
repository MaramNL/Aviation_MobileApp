import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView, Modal, Animated } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function Ticket() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [showCuteAlert, setShowCuteAlert] = useState(false);

  const triggerFarewell = () => {
    setShowCuteAlert(true);
  };

  const handleFinalExit = () => {
    setShowCuteAlert(false);
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <TouchableOpacity style={styles.closeBtn} onPress={triggerFarewell}>
        <Ionicons name="close" size={24} color="#FFF" />
      </TouchableOpacity>

      <SafeAreaView style={{flex: 1}}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.successHeader}>
            <MaterialCommunityIcons name="check-decagram" size={50} color="#4CAF50" />
            <Text style={styles.successText}>Booking Confirmed!</Text>
            <Text style={styles.subSuccess}>Ready for take-off?</Text>
          </View>
          
          <View style={styles.ticketCard}>
             
             <View style={styles.ticketTop}>
              <View style={styles.brandRow}>
                <Text style={styles.brandName}>MARAM AVIATION</Text>
                <View style={[styles.classBadge, params.cabin === 'Business' && {backgroundColor: '#E056FD'}]}>
                  <Text style={[styles.classText, params.cabin === 'Business' && {color: '#FFF'}]}>
                    {params.cabin || 'Economy'}
                  </Text>
                </View>
              </View>
              <View style={styles.flightMain}>
                <View><Text style={styles.cityCode}>{params.from}</Text><Text style={styles.cityFull}>Origin</Text></View>
                <View style={styles.flightAnim}>
                  <View style={styles.dashLine} /><MaterialCommunityIcons name="airplane" size={24} color="#6C5CE7" /><View style={styles.dashLine} />
                </View>
                <View style={{alignItems: 'flex-end'}}><Text style={styles.cityCode}>{params.to}</Text><Text style={styles.cityFull}>Destination</Text></View>
              </View>
            </View>

            <View style={styles.perforationWrapper}>
              <View style={styles.circleCutLeft} /><View style={styles.dashedDivider} /><View style={styles.circleCutRight} />
            </View>

            <View style={styles.ticketBottom}>
              <View style={styles.infoGrid}>
                <View style={styles.infoItem}><Text style={styles.infoLabel}>PASSENGER</Text><Text style={styles.infoVal}>{params.passengerName}</Text></View>
                <View style={styles.infoItem}><Text style={styles.infoLabel}>SEAT</Text><Text style={[styles.infoVal, {color: '#6C5CE7'}]}>{params.seat}</Text></View>
              </View>
              <View style={styles.qrSection}>
                <MaterialCommunityIcons name="barcode-scan" size={80} color="#333" />
                <Text style={styles.ticketID}>FLIGHT AUTH: {Math.random().toString(36).substring(7).toUpperCase()}</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.homeBtn} onPress={triggerFarewell}>
            <Ionicons name="heart" size={18} color="#E056FD" style={{marginRight: 8}} />
            <Text style={styles.homeBtnText}>Finish & Go Home</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>

      
      <Modal visible={showCuteAlert} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.cuteAlertBox}>
            <View style={styles.iconCircle}>
               <MaterialCommunityIcons name="airplane-takeoff" size={40} color="#6C5CE7" />
            </View>
            
            <Text style={styles.alertTitle}>Bon Voyage! ✨</Text>
            <Text style={styles.alertMessage}>
               Thank you for choosing <Text style={{fontWeight: 'bold', color: '#6C5CE7'}}>Maram Aviation</Text>. 
               {"\n\n"}We've sent the details to your email. Have a safe and magical flight! ❤️
            </Text>

            <TouchableOpacity style={styles.alertBtn} onPress={handleFinalExit}>
              <Text style={styles.alertBtnText}>See you soon!</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0C0F2F' },
  closeBtn: { position: 'absolute', top: 50, right: 20, zIndex: 10, padding: 10, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20 },
  content: { padding: 25, paddingTop: 60, alignItems: 'center' },
  successHeader: { alignItems: 'center', marginBottom: 25 },
  successText: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginTop: 10 },
  subSuccess: { color: '#AAA', fontSize: 13, marginTop: 5 },
  
  ticketCard: { width: '100%', backgroundColor: '#FFF', borderRadius: 25, overflow: 'hidden' },
  ticketTop: { padding: 25, paddingBottom: 15 },
  brandRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  brandName: { fontWeight: '900', fontSize: 16, color: '#0C0F2F' },
  classBadge: { backgroundColor: '#F0EEFF', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  classText: { color: '#6C5CE7', fontSize: 10, fontWeight: 'bold' },
  flightMain: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cityCode: { fontSize: 32, fontWeight: 'bold', color: '#0C0F2F' },
  cityFull: { fontSize: 12, color: '#AAA' },
  flightAnim: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  dashLine: { width: 30, height: 1, backgroundColor: '#DDD', marginHorizontal: 5 },
  perforationWrapper: { height: 30, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  circleCutLeft: { width: 30, height: 30, backgroundColor: '#0C0F2F', borderRadius: 15, marginLeft: -15 },
  circleCutRight: { width: 30, height: 30, backgroundColor: '#0C0F2F', borderRadius: 15, marginRight: -15 },
  dashedDivider: { flex: 1, height: 1, borderStyle: 'dashed', borderWidth: 1, borderColor: '#EEE', marginHorizontal: 10 },
  ticketBottom: { padding: 25, paddingTop: 10 },
  infoGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  infoItem: { flex: 1 },
  infoLabel: { fontSize: 9, color: '#AAA', fontWeight: 'bold', marginBottom: 4 },
  infoVal: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  qrSection: { alignItems: 'center', marginTop: 10 },
  ticketID: { marginTop: 5, fontSize: 10, color: '#CCC' },
  homeBtn: { marginTop: 40, width: '100%', padding: 20, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 20, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  homeBtnText: { color: '#FFF', fontWeight: 'bold' },

 
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(12, 15, 47, 0.85)',
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 30 
  },
  cuteAlertBox: { 
    backgroundColor: '#FFF', 
    width: '100%', 
    borderRadius: 40, 
    padding: 30, 
    alignItems: 'center',
    shadowColor: '#6C5CE7',
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10
  },
  iconCircle: { 
    width: 80, 
    height: 80, 
    backgroundColor: '#F0EEFF', 
    borderRadius: 40, 
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 20,
    marginTop: -70,     
    borderWidth: 5,
    borderColor: '#FFF'
  },
  alertTitle: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#0C0F2F', 
    marginBottom: 15 
  },
  alertMessage: { 
    fontSize: 15, 
    color: '#666', 
    textAlign: 'center', 
    lineHeight: 22,
    marginBottom: 25 
  },
  alertBtn: { 
    backgroundColor: '#6C5CE7', 
    paddingVertical: 15, 
    paddingHorizontal: 40, 
    borderRadius: 20,
    shadowColor: '#6C5CE7',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 4 }
  },
  alertBtnText: { 
    color: '#FFF', 
    fontWeight: 'bold', 
    fontSize: 16 
  }
});