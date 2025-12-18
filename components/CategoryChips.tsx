import React from "react";
import { StyleSheet, View } from "react-native";
import { Layout, Tab, TabView, Text } from "@ui-kitten/components";

const categories = ["Lugares", "Comida", "Eventos", "Deportes"];

type Props = {
  onSelectCategory?: (category: string) => void;
};

const CategoryChips = ({ onSelectCategory }: Props) => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    onSelectCategory?.(categories[index]);
  };

  return (
    <View>
      <TabView
        selectedIndex={selectedIndex}
        onSelect={handleSelect}
        tabBarStyle={styles.tabBar}
        indicatorStyle={styles.indicator}
      >
        {categories.map((title, index) => {
          const isActive = index === selectedIndex;

          return (
            <Tab
              key={title}
              title={() => (
                <Layout
                  style={[
                    styles.chip,
                    isActive && styles.chipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      isActive && styles.chipTextActive,
                    ]}
                  >
                    {title}
                  </Text>
                </Layout>
              )}
            />
          );
        })}
      </TabView>
    </View>
  );
};

export default CategoryChips;

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "transparent",
    elevation: 0,
  },
  indicator: {
    height: 0,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 30,
    backgroundColor: "#F1F3F6",
    marginHorizontal: 4,
  },
  chipActive: {
    backgroundColor: "#3BB2FD",
  },
  chipText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
  },
  chipTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
