import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button, TouchableOpacity } from 'react-native';

const menuItems = [
  { id: '1', name: 'Burger', price: 350 },
  { id: '2', name: 'Pizza', price: 800 },
  { id: '3', name: 'Sandwich', price: 250 },
  { id: '4', name: 'French Fries', price: 200 },
  { id: '5', name: 'Cold Drink', price: 100 }
];

export default function HomeScreen() {
  const [count, setCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleOrder = (price) => {
    setCount(count + 1);
    setTotal(total + price);
  };

  const handleClear = () => {
    setCount(0);
    setTotal(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus Cafe</Text>
      <Text style={styles.count}>{menuItems.length} Items on the Menu</Text>

      <FlatList
        data={menuItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleOrder(item.price)} style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>Rs. {item.price}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No items found</Text>
        }
      />

      <Text style={styles.totalText}>Items: {count}</Text>
      <Text style={styles.totalText}>Total: Rs. {total}</Text>
      <Button title="Clear Order" onPress={handleClear} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 20,
    paddingTop: 60,
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 10,
  },
  count: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: 'green',
  },
  item: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 18,
    color: 'green',
  },
  totalText: {
    fontSize: 18,
    marginVertical: 5,
  },
  empty: {
    textAlign: 'center',
    fontSize: 18,
    color: 'red',
  },
});