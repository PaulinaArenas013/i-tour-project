import { SafeAreaView } from "react-native-safe-area-context";
import { FlatList } from "react-native";
import { Text } from "@ui-kitten/components";
import IconCard from "@/components/iconCard";
import { FAVORITES_CARDS } from "@/components/favoritesCards";

const Favorites = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFF" }}>
      <Text
        style={{
          fontSize: 28,
          fontWeight: "800",
          paddingHorizontal: 16,
          marginBottom: 16,
        }}
      >
        Favorites
      </Text>

      <FlatList
        data={FAVORITES_CARDS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          paddingHorizontal: 16,
          marginBottom: 16,
        }}
        renderItem={({ item }) => (
          <IconCard title={item.title} subtitle={item.title} icon={item.icon} />
        )}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default Favorites;
