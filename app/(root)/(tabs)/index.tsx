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
  const popularPlaces = [
    {
      id: 1,
      title: "Puerto Banús",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      id: 2,
      title: "Playa La Fontanilla",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },
    {
      id: 3,
      title: "Casco Antiguo de Marbella",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b",
    },
    {
      id: 4,
      title: "Paseo Marítimo",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },
    {
      id: 5,
      title: "Parque de la Alameda",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf",
    },
  ];
  const recommendedPlaces = [
    {
      id: 6,
      title: "Restaurante El Puerto",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
    },
    {
      id: 7,
      title: "Chiringuito La Luna",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c",
    },
    {
      id: 8,
      title: "Cena Frente al Mar",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
    },
    {
      id: 9,
      title: "Tour en Yate Privado",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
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

          {/* POPULAR */}
          <View style={styles.sectionHeader}>
            <Text style={styles.text}>Popular</Text>

            <TouchableOpacity onPress={() => console.log("Ver todo Popular")}>
              <Text style={styles.seeAll}>Ver todo</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            horizontal
            data={popularPlaces}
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

          {/* RECOMENDADOS */}
          <View style={styles.sectionHeader}>
            <Text style={styles.text}>Recomendados</Text>

            <TouchableOpacity
              onPress={() => console.log("Ver todo Recomendados")}
            >
              <Text style={styles.seeAll}>Ver todo</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            horizontal
            data={recommendedPlaces}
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
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  seeAll: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3BB2FD",
  },
});
