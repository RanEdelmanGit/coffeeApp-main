import { StyleSheet, ScrollView, View } from "react-native";
import React from "react";
import Card from "../components/Card";

export default function Row({ Cards }) {
  // Calculate the appropriate price for each product
  const getProductPrice = (item) => {
    // If product has a direct price, use it
    if (item.price !== undefined && item.price !== null) {
      return item.price;
    }
    
    // If product has sizes array, find the lowest price
    if (item.sizes && item.sizes.length > 0) {
      const prices = item.sizes.map(size => size.price);
      return Math.min(...prices);
    }
    
    // If product has weight array, find the lowest price
    if (item.weight && item.weight.length > 0) {
      const prices = item.weight.map(weight => weight.price);
      return Math.min(...prices);
    }
    
    // Default fallback
    return null;
  };

  return (
    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        {Cards.map((item, index) => (
          <Card
            key={index}
            imgSrc={item.image}
            title={item.title}
            description={item.desc}
            price={getProductPrice(item)}
            productId={item.id}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
});
