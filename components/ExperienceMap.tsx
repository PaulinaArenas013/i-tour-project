import React, { useMemo, useState } from "react";
import { View, Text, Pressable, StyleSheet, Dimensions } from "react-native";
import MapView, { Marker, Region } from "react-native-maps";

type Place = {
  id: string;
  title: string;
  price: number;
  latitude: number;
  longitude: number;
  category?: string;
};

// Ejemplo con una region de marbella, esto hasta que den los ejemplos exactos de algunos lugares
const MARBELLA_REGION: Region = {
  latitude: 36.5101,
  longitude: -4.8824,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

export default function ExperienceMap({
  places,
  initialRegion = MARBELLA_REGION,
  onOpenDetails,
}: {
  places: Place[];
  initialRegion?: Region;
  onOpenDetails?: (place: Place) => void;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedPlace = useMemo(
    () => places.find((p) => p.id === selectedId) ?? null,
    [places, selectedId],
  );

  return (
    <View style={styles.container}>
      <MapView style={StyleSheet.absoluteFill} initialRegion={initialRegion}>
        {places.map((p) => {
          const isSelected = p.id === selectedId;

          return (
            <Marker
              key={p.id}
              coordinate={{ latitude: p.latitude, longitude: p.longitude }}
              onPress={() => setSelectedId(p.id)}
              tracksViewChanges={false}
            >
              <View style={[styles.pill, isSelected && styles.pillSelected]}>
                <Text
                  style={[
                    styles.pillText,
                    isSelected && styles.pillTextSelected,
                  ]}
                >
                  €{p.price}
                </Text>
              </View>
            </Marker>
          );
        })}
      </MapView>

      {/* Card inferior (simple) */}
      {selectedPlace && (
        <Pressable
          style={styles.bottomCard}
          onPress={() => onOpenDetails?.(selectedPlace)}
        >
          <Text style={styles.cardTitle}>{selectedPlace.title}</Text>
          <Text style={styles.cardSubtitle}>
            Desde €{selectedPlace.price}{" "}
            {selectedPlace.category ? `· ${selectedPlace.category}` : ""}
          </Text>
          <Text style={styles.cardHint}>Toca para ver detalles</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.12)",
    elevation: 3,
  },
  pillSelected: {
    backgroundColor: "black",
    borderColor: "black",
  },
  pillText: { fontSize: 12, fontWeight: "700", color: "black" },
  pillTextSelected: { color: "white" },

  bottomCard: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 16,
    padding: 14,
    borderRadius: 16,
    backgroundColor: "white",
    elevation: 6,
  },
  cardTitle: { fontSize: 16, fontWeight: "800" },
  cardSubtitle: { marginTop: 2, fontSize: 13, opacity: 0.75 },
  cardHint: { marginTop: 10, fontSize: 12, opacity: 0.55 },
});
