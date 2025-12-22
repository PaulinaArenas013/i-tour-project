import React, { useState } from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "@ui-kitten/components";
import { Heart, Star1 } from "iconsax-react-nativejs";

type Props = {
  image: string;
  title: string;
  rating: number;
  chips: string[];
};

const PlaceCard = ({ image, title, rating, chips }: Props) => {
  const [favorite, setFavorite] = useState(false);

  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.image} />

      {/* TOP CHIPS */}
      <View style={styles.topOverlay}>
        <View style={styles.chipsRow}>
          {chips.slice(0, 2).map((chip) => (
            <View key={chip} style={styles.chip}>
              <Text style={styles.chipText}>{chip}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* BOTTOM INFO */}
      <View style={styles.bottomOverlay}>
        {/* TITLE (fila superior) */}
        <View style={styles.titleChip}>
          <Text numberOfLines={1} style={styles.titleText}>
            {title}
          </Text>
        </View>

        {/* RATING + HEART (fila inferior) */}
        <View style={styles.bottomRow}>
          <View style={styles.ratingChip}>
            <Star1 size={12} color="#FFC107" variant="Bold" />
            <Text style={styles.ratingText}>{rating}</Text>
          </View>

          <TouchableOpacity onPress={() => setFavorite(!favorite)}>
            <Heart
              size={20}
              variant={favorite ? "Bold" : "Outline"}
              color={favorite ? "#FF3B30" : "#FFF"}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default PlaceCard;

const styles = StyleSheet.create({
  card: {
    width: 160,
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
    marginRight: 12,
  },

  image: {
    width: "100%",
    height: "100%",
  },

  topOverlay: {
    position: "absolute",
    top: 8,
    left: 8,
    right: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  chipsRow: {
    flexDirection: "row",
    gap: 6,
  },

  chip: {
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },

  chipText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFF",
  },

  bottomOverlay: {
    position: "absolute",
    bottom: 10,
    left: 10,
    right: 10,
    gap: 6,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  titleText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFF",
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },

  ratingChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.55)",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },

  ratingText: {
    fontSize: 11,
    color: "#FFF",
    fontWeight: "600",
  },

  titleChip: {
    backgroundColor: "rgba(0,0,0,0.55)",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
});
