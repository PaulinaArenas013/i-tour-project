import * as eva from "@eva-design/eva";
import { ApplicationProvider, Input, Layout } from "@ui-kitten/components";
import {
  ArrowDown2,
  Location,
  SearchNormal1,
  Setting4,
} from "iconsax-react-nativejs";
import CategoryChips from "@/components/CategoryChips";
import PlaceCard from "@/components/PlaceCard";
import { FlatList } from "react-native";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Lugares");
  const places = [
    {
      id: 1,
      title: "Restaurante El Puerto",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
    },
    {
      id: 2,
      title: "Playa La Fontanilla",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      id: 3,
      title: "Puerto Banús",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
  ];

  const SearchIcon = () => <SearchNormal1 size={20} color="#3BB2FD" />;
  const FilterIcon = () => (
    <TouchableOpacity onPress={() => console.log("Abrir filtros")}>
      <Setting4 size={20} color="#3BB2FD" />
    </TouchableOpacity>
  );

  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      <SafeAreaView style={styles.safeArea}>
        <Layout style={styles.container}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>
              Explore{"\n"}
              <Text style={styles.headerCity}>Marbella</Text>
            </Text>

            {/* RIGHT LOCATION SELECT */}
            <TouchableOpacity style={styles.locationRow}>
              <Location size={16} color="#3BB2FD" variant="Bold" />
              <Text style={styles.locationText}>Marbella, ES</Text>
              <ArrowDown2 size={16} color="#3BB2FD" />
            </TouchableOpacity>
          </View>

          {/* SEARCH INPUT */}
          <Input
            placeholder="¿Qué hacemos hoy?"
            value={query}
            onChangeText={setQuery}
            accessoryLeft={SearchIcon}
            accessoryRight={FilterIcon}
            style={styles.input}
            textStyle={styles.inputText}
          />

          <CategoryChips onSelectCategory={setCategory} />

          <Text style={styles.text}>Popular</Text>

          <FlatList
            horizontal
            data={places}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <PlaceCard
                image={item.image}
                title={item.title} 
                rating={item.rating}
                chips={[]} 
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 10 }}
          />

          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={places}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <PlaceCard
                image={item.image}
                title={item.title}
                rating={item.rating}
                chips={[]}
              />
            )}
          />

          <Text style={styles.text}>Recomendados</Text>
        </Layout>
      </SafeAreaView>
    </ApplicationProvider>
  );
};

export default Home;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    gap: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000",
  },
  subtitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#000",
  },
  input: {
    borderRadius: 100,
    overflow: "hidden",
    paddingVertical: 14,
  },
  inputText: {
    fontSize: 16,
    color: "#000",
  },
  text: {
    fontSize: 20,
    color: "#000",
    fontWeight: "bold",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#000",
  },
  headerCity: {
    fontWeight: "800",
  },
  locationText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#3BB2FD",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
});
