
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = {
  name: string;
  price: number;
};

export default function MenuCard({ name, price }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>
        Fresh and delicious food!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 3
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333'
  },
  price: {
    fontSize: 18,
    color: 'green',
    marginTop: 5
  },
  details: {
    fontSize: 14,
    color: 'gray',
    marginTop: 8
  }
});
