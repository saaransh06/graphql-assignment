// app/doctors/[id].tsx

import { useLocalSearchParams, Stack } from "expo-router";
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from "react-native";
import { useQuery, gql } from '@apollo/client';

const GET_DOCTORS = gql`
  query GetDoctorsBySpecialty($city: String!, $specialtyId: ID!) {
    doctorsBySpecialty(city: $city, specialtyId: $specialtyId) {
      id
      name
      contact
      rating
      city
    }
  }
`;

export default function DoctorList() {
  const { id, name } = useLocalSearchParams();

  const { loading, error, data } = useQuery(GET_DOCTORS, {
    variables: { 
      city: "Amritsar", // You can make this dynamic later too!
      specialtyId: id 
    }
  });

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#0000ff" /></View>;
  
  if (error) return <View style={styles.center}><Text style={styles.error}>Error: {error.message}</Text></View>;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: name as string }} />

      {data.doctorsBySpecialty.length === 0 ? (
        <Text style={styles.emptyText}>No doctors found for this category.</Text>
      ) : (
        <FlatList
          data={data.doctorsBySpecialty}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.doctorName}>{item.name}</Text>
                <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>⭐ {item.rating || "N/A"}</Text>
                </View>
              </View>
              
              <Text style={styles.detail}>📍 {item.city}</Text>
              <Text style={styles.detail}>📞 {item.contact}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 15 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingBadge: {
    backgroundColor: '#fff9c4', // Light yellow
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingText: {
    fontWeight: 'bold',
    color: '#fbc02d',
  },
  detail: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#999',
  },
  error: { color: 'red', textAlign: 'center' }
});