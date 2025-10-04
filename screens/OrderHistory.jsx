import { StyleSheet, View, ScrollView, Text } from "react-native";
import React from "react";
import MenuAndProfile from "../components/MenuAndProfile";
import OrderDate from "../components/OrderDate";
import HistoryCard from "../components/HistoryCard";
import { useCart } from "../contexts/CartContext";

export default function OrderHistory() {
  const { orderHistory } = useCart();

  const renderOrderHistory = () => {
    if (orderHistory.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No orders yet</Text>
          <Text style={styles.emptySubtext}>Your order history will appear here</Text>
        </View>
      );
    }

    // Render each order as a separate card
    return orderHistory.map((order) => (
      <View key={order.id} style={styles.orderCard}>
        <OrderDate date={order.date} totalAmount={order.total} />
        {order.items.map((item, index) => (
          <HistoryCard key={`${order.id}-${index}`} item={item} />
        ))}
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      <MenuAndProfile title={"Order History"} />
      <ScrollView>
        {renderOrderHistory()}
      </ScrollView>
      <View style={styles.downloadButton}>
        <Text style={styles.download}>Download</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 60,
    backgroundColor: "#0d0f14",
    height: "100%",
  },
  downloadButton: {
    width: 330,
    height: 60,
    backgroundColor: "#D17842",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: 20,
  },
  download: {
    fontSize: 16,
    color: "white",
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 24,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#AEAEAE',
    textAlign: 'center',
  },
  orderCard: {
    marginBottom: 20,
  },
});
