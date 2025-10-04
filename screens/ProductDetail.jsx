import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AntDesign } from "@expo/vector-icons";
import { data } from "../data";
import { useCart } from "../contexts/CartContext";
import { useFavorites } from "../contexts/FavoritesContext";
import Toast from "../components/Toast";
import { showErrorToast, showCartToast } from "../utils/toastUtils";

const { width } = Dimensions.get("window");

export default function ProductDetail({ route, navigation }) {
  const { productId } = route.params;
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [imageError, setImageError] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastConfig, setToastConfig] = useState({});
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  // Find the product in both cards1 and cards2
  const product = [...data.cards1, ...data.cards2].find(
    (item) => item.id === productId
  );

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Product not found</Text>
      </View>
    );
  }

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
  };

  const handleWeightSelect = (weight) => {
    setSelectedWeight(weight);
  };

  const handleQuantityChange = (change) => {
    setQuantity((prev) => Math.max(1, prev + change));
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const getCurrentPrice = () => {
    if (product.sizes && selectedSize) {
      return selectedSize.price;
    }
    if (product.weight && selectedWeight) {
      return selectedWeight.price;
    }
    return product.price || 0;
  };

  const handleAddToCart = () => {
    // Check if user has selected a size or weight
    if (!selectedSize && !selectedWeight) {
      showErrorToast(
        setToastConfig, 
        setShowToast, 
        "Selection Required", 
        "Please select a size or weight before adding to cart."
      );
      return;
    }

    // Add to cart using the context
    addToCart(product, selectedSize, selectedWeight, quantity);
    
    // Show cart message with shopping bag icon
    showCartToast(
      setToastConfig,
      setShowToast,
      "Added to Cart",
      `${product.title} has been added to your cart!`,
      [
        {
          text: "Continue Shopping",
          onPress: () => {
            setShowToast(false);
            navigation.goBack();
          }
        },
        {
          text: "View Cart",
          onPress: () => {
            setShowToast(false);
            navigation.navigate("Cart");
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Sticky Header with back button and heart icon */}
      <View style={styles.stickyHeader}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <AntDesign name="left" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.heartButton}
          onPress={() => toggleFavorite(product)}
        >
          <AntDesign 
            name="heart" 
            size={24} 
            color={isFavorite(product.id) ? "#dc3535" : "#AEAEAE"} 
          />
        </TouchableOpacity>
      </View>
      
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Product Image */}
        <View style={styles.imageContainer}>
          <Image 
            source={imageError ? require("../assets/drop.png") : { uri: product.image }} 
            style={styles.productImage}
            onError={handleImageError}
          />
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.productTitle}>{product.title}</Text>
          <Text style={styles.productDescription}>{product.desc}</Text>

          {/* Size Selection for Coffee Drinks */}
          {product.sizes && (
            <View style={styles.selectionContainer}>
              <Text style={styles.selectionTitle}>Size</Text>
              <View style={styles.optionsContainer}>
                {product.sizes.map((size) => (
                  <TouchableOpacity
                    key={size.id}
                    style={[
                      styles.optionButton,
                      selectedSize?.id === size.id && styles.selectedOption,
                    ]}
                    onPress={() => handleSizeSelect(size)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selectedSize?.id === size.id && styles.selectedOptionText,
                      ]}
                    >
                      {size.size}
                    </Text>
                    <Text
                      style={[
                        styles.optionPrice,
                        selectedSize?.id === size.id && styles.selectedOptionText,
                      ]}
                    >
                      ${size.price}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Weight Selection for Coffee Beans */}
          {product.weight && (
            <View style={styles.selectionContainer}>
              <Text style={styles.selectionTitle}>Weight</Text>
              <View style={styles.optionsContainer}>
                {product.weight.map((weight) => (
                  <TouchableOpacity
                    key={weight.id}
                    style={[
                      styles.optionButton,
                      selectedWeight?.id === weight.id && styles.selectedOption,
                    ]}
                    onPress={() => handleWeightSelect(weight)}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selectedWeight?.id === weight.id && styles.selectedOptionText,
                      ]}
                    >
                      {weight.size}
                    </Text>
                    <Text
                      style={[
                        styles.optionPrice,
                        selectedWeight?.id === weight.id && styles.selectedOptionText,
                      ]}
                    >
                      ${weight.price}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Quantity Selector */}
          <View style={styles.quantityContainer}>
            <Text style={styles.quantityTitle}>Quantity</Text>
            <View style={styles.quantitySelector}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleQuantityChange(-1)}
              >
                <Text style={styles.quantityButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => handleQuantityChange(1)}
              >
                <Text style={styles.quantityButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Price and Add to Cart */}
          <View style={styles.priceContainer}>
            <View style={styles.priceInfo}>
              <Text style={styles.priceLabel}>Total Price</Text>
              <Text style={styles.totalPrice}>
                ${(getCurrentPrice() * quantity).toFixed(2)}
              </Text>
            </View>
            <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      
      {/* Custom Toast */}
      <Toast
        visible={showToast}
        title={toastConfig.title}
        message={toastConfig.message}
        type={toastConfig.type}
        buttons={toastConfig.buttons}
        onClose={() => setShowToast(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0d0f14",
  },
  stickyHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "rgba(13, 15, 20, 0.9)",
  },
  backButton: {
    padding: 10,
  },
  heartButton: {
    padding: 10,
    backgroundColor: "#21262E",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#21262e",
  },
  imageContainer: {
    alignItems: "center",
    paddingTop: 100,
    paddingBottom: 20,
  },
  productImage: {
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: 20,
    resizeMode: "cover",
  },
  infoContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  productTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  productDescription: {
    color: "#A0A0A0",
    fontSize: 16,
    marginBottom: 30,
    lineHeight: 24,
  },
  selectionContainer: {
    marginBottom: 30,
  },
  selectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  optionButton: {
    backgroundColor: "#252A32",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "transparent",
    minWidth: 80,
    alignItems: "center",
  },
  selectedOption: {
    backgroundColor: "#D17842",
    borderColor: "#D17842",
  },
  optionText: {
    color: "white",
    fontSize: 14,
    fontWeight: "500",
  },
  selectedOptionText: {
    color: "white",
  },
  optionPrice: {
    color: "#A0A0A0",
    fontSize: 12,
    marginTop: 2,
  },
  quantityContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  quantityTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#252A32",
    borderRadius: 10,
    padding: 5,
  },
  quantityButton: {
    backgroundColor: "#D17842",
    width: 35,
    height: 35,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  quantityText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginHorizontal: 20,
    minWidth: 30,
    textAlign: "center",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#252A32",
    padding: 20,
    borderRadius: 15,
  },
  priceInfo: {
    flex: 1,
  },
  priceLabel: {
    color: "#A0A0A0",
    fontSize: 14,
    marginBottom: 5,
  },
  totalPrice: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  addToCartButton: {
    backgroundColor: "#D17842",
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 10,
  },
  addToCartText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0d0f14",
  },
  errorText: {
    color: "white",
    fontSize: 18,
  },
});
