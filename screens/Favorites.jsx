import { StyleSheet, View, ScrollView, Text } from "react-native";
import React from "react";
import MenuAndProfile from "../components/MenuAndProfile";
import FavoriteCard from "../components/FavoriteCard";
import { useFavorites } from "../contexts/FavoritesContext";

export default function Favorites() {
  const { favoriteItems } = useFavorites();

  return (
    <View style={styles.container}>
      <MenuAndProfile title="Favorites" />
      <ScrollView style={{ backgroundColor: "#0d0f14" }}>
        {favoriteItems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No favorites yet</Text>
            <Text style={styles.emptySubtext}>Add items to your favorites by tapping the heart icon</Text>
          </View>
        ) : (
          favoriteItems.map((item) => (
            <FavoriteCard key={item.id} item={item} likes={1234} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: "white",
  },
  container: {
    paddingTop: 50,
    backgroundColor: "#0d0f14",
    height: "100%",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
    paddingHorizontal: 40,
  },
  emptyText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  emptySubtext: {
    color: "#AEAEAE",
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
});
