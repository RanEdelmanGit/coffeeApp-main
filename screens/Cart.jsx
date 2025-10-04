import { StyleSheet, Text, View, ScrollView } from "react-native";
import React, { useState } from "react";
import CartItem from "../components/CartItem";
import MenuAndProfile from "../components/MenuAndProfile";
import CheckOut from "../components/CheckOut";
import OrderCompletedModal from "../components/OrderCompletedModal";
import { useCart } from "../contexts/CartContext";

const Cart = ({ navigation }) => {
  const { cartItems, updateCartItem, getTotalAmount, completeOrder } = useCart();
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);

  console.log('Cart rendering with items:', cartItems.length);
  console.log('Cart items:', cartItems.map(item => ({ id: item.id, title: item.title })));

  const handleValueChange = (itemId, sizeOrWeightId, newCount) => {
    updateCartItem(itemId, sizeOrWeightId, newCount);
  };

  const handlePay = () => {
    const total = getTotalAmount();
    if (total > 0) {
      setOrderTotal(total);
      const order = completeOrder();
      setShowOrderModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowOrderModal(false);
    // Navigate to Home screen after closing the modal
    if (navigation) {
      navigation.navigate('Home');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.topNavContainer}>
        <MenuAndProfile title={"Cart"} />
      </View>
      <View style={[styles.cartItemContainer, { marginTop: 20 }]}>
        {cartItems
          .filter(item => {
            // Only show items that have at least one size or weight with count > 0
            if (item.sizes) {
              return item.sizes.some(size => size.count > 0);
            }
            if (item.weight) {
              return item.weight.some(weight => weight.count > 0);
            }
            return false;
          })
          .map((item) => (
            <CartItem key={item.id} item={item} onValueChange={handleValueChange} />
          ))}
      </View>
      <CheckOut totalPrice={getTotalAmount()} onPay={handlePay} />
      <OrderCompletedModal 
        visible={showOrderModal} 
        onClose={handleCloseModal} 
        orderTotal={orderTotal} 
      />
    </ScrollView>
  );
};

export default Cart;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#0C0F14",
  },
  topNavContainer: {
    marginTop: 60,
  },
  cartItemContainer: {
    flex: 1,
    alignItems: "center",
  },
});
