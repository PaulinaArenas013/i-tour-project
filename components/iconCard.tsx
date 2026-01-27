import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Text } from "@ui-kitten/components";

type IconCardProps = {
  title: string;
  subtitle:string;
  icon: React.ReactNode;
  onPress?: () => void;
};

const IconCard = ({ title,subtitle, icon, onPress }: IconCardProps) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={styles.iconContainer}>{icon}</View>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

export default IconCard;

const styles = StyleSheet.create({
  card: {
    width: 190,
    height: 210,
    backgroundColor: "#F9FAFB",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },
  iconContainer: {
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "900",
    alignItems:"flex-end",
  },
    subtitle: {
    fontSize: 14,
    fontWeight: "600",
    alignItems:"flex-end",
  },
});
