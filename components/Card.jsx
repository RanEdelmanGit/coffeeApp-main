import { StyleSheet, Text, TouchableOpacity, View, Image } from "react-native";
import React, { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

export default function Card({ imgSrc, title, description, price, productId }) {
  const navigation = useNavigation();
  const [imageError, setImageError] = useState(false);
  
  const handleCardPress = () => {
    if (productId) {
      navigation.navigate("ProductDetail", { productId });
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  // Format price display - show price with two decimals or "View Options"
  const getDisplayPrice = () => {
    if (price !== undefined && price !== null) {
      return price.toFixed(2);
    }
    return "View Options";
  };

  // Show price with proper formatting
  const shouldShowPrice = price !== undefined && price !== null;

  return (
    <TouchableOpacity onPress={handleCardPress}>
      <LinearGradient
        colors={["#252A32", "rgba(38, 43, 51, 0)"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.container}>
          <Image 
            style={styles.image} 
            source={imageError ? require("../assets/drop.png") : { uri: imgSrc }}
            onError={handleImageError}
          />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
          <View style={styles.priceContainer}>
            <View style={styles.dollarContainer}>
              {shouldShowPrice ? (
                <>
                  <Text style={styles.dollar}>$</Text>
                  <Text style={styles.price}>{getDisplayPrice()}</Text>
                </>
              ) : (
                <Text style={styles.viewOptionsText}>View Options</Text>
              )}
            </View>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 15,
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingHorizontal: 7,
  },
  image: {
    width: 130,
    height: 130,
    borderRadius: 10,
    alignSelf: "center",
  },
  title: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    paddingTop: 10,
  },
  description: {
    color: "white",
    fontSize: 12,
    paddingTop: 5,
  },
  price: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    padding: 10,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  dollar: {
    color: "#D17842",
    fontSize: 20,
  },
  dollarContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  gradient: {
    marginTop: 20,
    marginLeft: 30,
    height: 250,
    width: 155,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
  viewOptionsText: {
    color: "#D17842",
    fontSize: 14,
    fontWeight: "600",
  },
});
