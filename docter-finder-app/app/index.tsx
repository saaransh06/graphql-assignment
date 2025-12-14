// app/index.tsx

import { Text, View, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from "react-native";
import { useQuery, gql } from '@apollo/client';
import { useRouter } from "expo-router"; 

const GET_SPECIALIZATIONS = gql`
  query GetSpecializations {
    specializations(city: "Amritsar") {
      id
      name
    }
  }
`;

export default function Index() {
  const router = useRouter(); 
  const { loading, error, data } = useQuery(GET_SPECIALIZATIONS);

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#0000ff" /></View>;
  
  if (error) return (
    <View style={styles.center}>
      <Text style={styles.error}>Error: {error.message}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Doctor Finder 🩺</Text>
      <Text style={styles.subHeader}>Select a Category:</Text>

      <FlatList
        data={data.specializations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          
          <TouchableOpacity 
            style={styles.card}
            onPress={() => {
              
              router.push({
                pathname: "./doctors/[id]",
                params: { id: item.id, name: item.name }
              });
            }}
          >
            <Text style={styles.cardText}>{item.name}</Text>
            <Text style={styles.arrow}>→</Text> 
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  subHeader: { fontSize: 16, color: '#666', marginBottom: 20 },
  
  card: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 10,
    borderRadius: 12,
    flexDirection: 'row', // Align text and arrow
    justifyContent: 'space-between',
    shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2, 
  },
  cardText: { fontSize: 18, fontWeight: '500' },
  arrow: { fontSize: 18, color: '#ccc', fontWeight: 'bold' },
  error: { color: 'red', textAlign: 'center' }
});