import React from "react";
import { StyleSheet, ScrollView, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Layout,
  Text,
  Input,
  List,
  ListItem,
  Button,
  Datepicker,
  Icon,
} from "@ui-kitten/components";
import { Map, SunFog, Calendar, Gps, Signpost } from "iconsax-react-nativejs";
import { Cycling, Cutlery, HotAirBalloon } from "iconoir-react-native";
import { router } from "expo-router";

type Suggestion = {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ReactElement;
};

const iconCircleStyle = {
  width: 48,
  height: 48,
  borderRadius: 24,
  backgroundColor: "#D1F4FA",
  alignItems: "center" as const,
  justifyContent: "center" as const,
};

const iconTextStyle = {
  fontSize: 24,
};

const SUGGESTIONS: Suggestion[] = [
  {
    id: "near",
    title: "Explora destinos cerca de ti",
    subtitle: "Descubre experiencias, restaurantes, etc",
    icon: (
      <View style={[iconCircleStyle, { backgroundColor: "#D2EEFF" }]}>
        <Gps size={24} color="#099EFC" />
      </View>
    ),
  },
  {
    id: "casco",
    title: "Casco Antiguo",
    subtitle: "Destino popular",
    icon: (
      <View style={[iconCircleStyle, { backgroundColor: "#CEFFF2" }]}>
        <Signpost size={24} color="#06D6A0" />
      </View>
    ),
  },
  {
    id: "barrio",
    title: "Barrio Alto",
    subtitle: "Destino popular",
    icon: (
      <View style={[iconCircleStyle, { backgroundColor: "#FFE4D6" }]}>
        <Signpost size={24} color="#FF8C42" />
      </View>
    ),
  },
];

type PreferenceKey = "Todo" | "Lugares" | "Eventos" | "Comida" | "Deportes";

const SearchPlace = () => {
  const [query, setQuery] = React.useState("");
  const [preference, setPreference] = React.useState<PreferenceKey>("Todo");
  const [date, setDate] = React.useState<Date | undefined>(undefined);
  const [adults, setAdults] = React.useState(1);

  const onClearFilters = () => {
    setQuery("");
    setPreference("Todo");
    setDate(undefined);
    setAdults(1);
  };

  const handleSearch = () => {
    router.push({
      pathname: "/map-location",
      params: {
        q: query,
        pref: preference,
        adults: String(adults),
        date: date ? date.toISOString() : "",
      },
    });
  };

  const SearchIcon = (props: any) => <Icon {...props} name="search-outline" />;

  return (
    <SafeAreaView style={styles.safe}>
      <Layout style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Icon name="arrow-back" style={styles.backIcon} fill="#000" />
          </Pressable>
          <Text category="h6" style={styles.headerTitle}>
            Encuentra tu destino
          </Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Search input */}
          <Input
            placeholder="Busca tu destino o dirección"
            value={query}
            onChangeText={setQuery}
            style={styles.search}
            size="large"
            accessoryLeft={SearchIcon}
          />

          {/* Sugerencias */}
          <Text category="s1" style={styles.sectionTitle}>
            Sugerencias
          </Text>

          <View style={styles.suggestionsContainer}>
            {SUGGESTIONS.map((item) => (
              <Pressable key={item.id} style={styles.suggestionItem}>
                <View style={styles.suggestionIcon}>{item.icon}</View>
                <View style={styles.suggestionText}>
                  <Text category="s1" style={styles.suggestionTitle}>
                    {item.title}
                  </Text>
                  <Text appearance="hint" category="c1">
                    {item.subtitle}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>

          {/* Preferencia */}
          <Text category="s1" style={styles.sectionTitle}>
            Preferencia de destino
          </Text>

          <View style={styles.chipsWrap}>
            <Chip
              label="Todo"
              icon={
                <Map
                  size={18}
                  color={preference === "Todo" ? "#FFFFFF" : "#4B6EFF"}
                  variant="Bold"
                />
              }
              active={preference === "Todo"}
              onPress={() => setPreference("Todo")}
            />
            <Chip
              label="Lugares"
              icon={
                <SunFog
                  size={18}
                  color={preference === "Lugares" ? "#FFFFFF" : "#4B6EFF"}
                  variant="Bold"
                />
              }
              active={preference === "Lugares"}
              onPress={() => setPreference("Lugares")}
            />
            <Chip
              label="Eventos"
              icon={
                <HotAirBalloon
                  width={18}
                  height={18}
                  color={preference === "Eventos" ? "#FFFFFF" : "#4B6EFF"}
                  strokeWidth={2}
                />
              }
              active={preference === "Eventos"}
              onPress={() => setPreference("Eventos")}
            />
            <Chip
              label="Comida"
              icon={
                <Cutlery
                  width={18}
                  height={18}
                  color={preference === "Comida" ? "#FFFFFF" : "#4B6EFF"}
                  strokeWidth={2}
                />
              }
              active={preference === "Comida"}
              onPress={() => setPreference("Comida")}
            />
            <Chip
              label="Deportes"
              icon={
                <Cycling
                  width={18}
                  height={18}
                  color={preference === "Deportes" ? "#FFFFFF" : "#4B6EFF"}
                  strokeWidth={2}
                />
              }
              active={preference === "Deportes"}
              onPress={() => setPreference("Deportes")}
            />
          </View>

          {/* Fechas */}
          <Text category="s1" style={styles.sectionTitle}>
            Añadir fecha
          </Text>

          <Datepicker
            placeholder="Seleccione una fecha"
            date={date}
            onSelect={(nextDate) => setDate(nextDate)}
            accessoryLeft={(props) => <Calendar size={20} color="#9E9E9E" />}
            style={styles.datepicker}
          />

          {/* Personas */}
          <Text category="s1" style={styles.sectionTitle}>
            Personas
          </Text>

          <View style={styles.peopleContainer}>
            <View style={styles.peopleRow}>
              <View style={{ flex: 1 }}>
                <Text category="s1" style={styles.peopleTitle}>
                  Adultos
                </Text>
                <Text
                  appearance="hint"
                  category="c1"
                  style={styles.peopleSubtitle}
                >
                  15 años o más
                </Text>
              </View>

              <View style={styles.counter}>
                <Pressable
                  style={[
                    styles.counterButton,
                    adults <= 1 && styles.counterButtonDisabled,
                  ]}
                  disabled={adults <= 1}
                  onPress={() => setAdults((v) => Math.max(1, v - 1))}
                >
                  <Text style={styles.counterButtonText}>−</Text>
                </Pressable>
                <Text style={styles.counterValue} category="s1">
                  {adults}
                </Text>
                <Pressable
                  style={styles.counterButton}
                  onPress={() => setAdults((v) => v + 1)}
                >
                  <Text style={styles.counterButtonText}>+</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Bottom actions */}
          <View style={styles.bottomRow}>
            <Button
              appearance="ghost"
              style={styles.clearBtn}
              onPress={onClearFilters}
            >
              {(evaProps) => (
                <Text {...evaProps} style={styles.clearBtnText}>
                  Limpiar filtros
                </Text>
              )}
            </Button>
            <Button style={styles.searchBtn} onPress={handleSearch}>
              {(evaProps) => (
                <Text {...evaProps} style={styles.searchBtnText}>
                  Buscar
                </Text>
              )}
            </Button>
          </View>
        </ScrollView>
      </Layout>
    </SafeAreaView>
  );
};

const Chip = ({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon: React.ReactElement;
  active: boolean;
  onPress: () => void;
}) => {
  return (
    <Pressable
      style={[styles.chip, active && styles.chipActive]}
      onPress={onPress}
    >
      <View style={styles.chipIcon}>{icon}</View>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { flex: 1, backgroundColor: "#FFFFFF" },

  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },

  content: { paddingHorizontal: 16, paddingBottom: 24 },

  search: {
    borderRadius: 24,
    marginTop: 8,
    backgroundColor: "#F5F7FA",
    borderColor: "transparent",
  },

  sectionTitle: {
    marginTop: 24,
    marginBottom: 12,
    fontSize: 16,
    fontWeight: "600",
  },

  suggestionsContainer: {
    gap: 12,
  },
  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    gap: 12,
  },
  suggestionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D1F4FA",
    alignItems: "center",
    justifyContent: "center",
  },
  iconText: {
    fontSize: 24,
  },
  suggestionText: {
    flex: 1,
  },
  suggestionTitle: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 2,
  },

  chipsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#EEF2FF",
    gap: 6,
  },
  chipActive: {
    backgroundColor: "#4B6EFF",
  },
  chipIcon: {
    // Este contenedor ayuda a mantener el icono centrado
  },
  chipText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#4B6EFF",
  },
  chipTextActive: {
    color: "#FFFFFF",
  },

  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F7FA",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  datepicker: {
    backgroundColor: "#F3F8FE",
    borderRadius: 100,
  },
  calendarIcon: {
    marginRight: 4,
  },
  datePlaceholder: {
    flex: 1,
    fontSize: 15,
    color: "#9E9E9E",
  },

  peopleContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },
  peopleRow: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  peopleTitle: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 2,
  },
  peopleSubtitle: {
    fontSize: 13,
    color: "#9E9E9E",
  },
  counter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  counterButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#4B6EFF",
    alignItems: "center",
    justifyContent: "center",
  },
  counterButtonDisabled: {
    backgroundColor: "#E8E8E8",
  },
  counterButtonText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  counterValue: {
    minWidth: 24,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "500",
  },

  bottomRow: {
    marginTop: 32,
    flexDirection: "row",
    gap: 12,
  },
  clearBtn: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: "#EEF2FF",
    borderColor: "transparent",
  },
  clearBtnText: {
    color: "#4B6EFF",
    fontSize: 15,
    fontWeight: "600",
  },
  searchBtn: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: "#4B6EFF",
  },
  searchBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
});

export default SearchPlace;
