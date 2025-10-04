import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";

import { LinearGradient } from "expo-linear-gradient";
import SizeAndAmount from "./SizeAndAmount";

export default function HistoryCard({ item }) {
  // Calculate the total price for this specific item
  const getItemTotal = () => {
    if (item.sizes) {
      return item.sizes.reduce((sum, size) => sum + (size.count * size.price), 0);
    } else if (item.weight) {
      return item.weight.reduce((sum, weight) => sum + (weight.count * weight.price), 0);
    }
    return 0;
  };

  const renderSizeAndAmounts = () => {
    if (item.sizes) {
      return item.sizes
        .filter(size => size.count > 0)
        .map((size, index) => (
          <SizeAndAmount
            key={index}
            size={size.size}
            price={size.price}
            amount={size.count}
            total={size.price * size.count}
          />
        ));
    } else if (item.weight) {
      return item.weight
        .filter(weight => weight.count > 0)
        .map((weight, index) => (
          <SizeAndAmount
            key={index}
            size={weight.size}
            price={weight.price}
            amount={weight.count}
            total={weight.price * weight.count}
          />
        ));
    }
    return null;
  };

  return (
    <LinearGradient
      colors={["#252A32", "rgba(38, 43, 51, 0)"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <View>
        <View style={styles.rowContainer}>
          <Image style={styles.image} source={{ uri: item.image }} />
          <View style={styles.textContainer}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.desc}</Text>
          </View>
          <View style={styles.dollarContainer}>
            <Text style={styles.dollar}>$</Text>
            <Text style={styles.price}>{getItemTotal().toFixed(2)}</Text>
          </View>
        </View>
        {renderSizeAndAmounts()}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    marginTop: 20,
    marginLeft: 30,
    paddingBottom: 20,
    marginBottom: 10,
    width: 330,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  image: {
    height: 60,
    width: 60,
    alignSelf: "flex-start",
    marginTop: 15,
    backgroundColor: "white",
    borderRadius: 10,
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    paddingTop: 10,
  },
  description: {
    color: "#AEAEAE",
    fontSize: 12,
    paddingTop: 5,
  },
  rowContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 30,
  },
  dollar: {
    color: "#D17842",
    fontSize: 20,
  },
  dollarContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 10,
    marginLeft: "auto",
  },
  price: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    paddingLeft: 5,
  },
});
