import { router, useLocalSearchParams } from "expo-router";
import ExperienceMap from "@/components/ExperienceMap";

export default function MapLocationScreen() {
  const params = useLocalSearchParams<{
    q?: string;
    pref?: string;
    adults?: string;
    start?: string;
    end?: string;
  }>();

  const places = [
    {
      id: "1",
      title: `Caminata al atardecer ${params.q ? `(${params.q})` : ""}`,
      price: 25,
      latitude: 36.509,
      longitude: -4.885,
      category: params.pref || "Outdoor",
    },
    {
      id: "2",
      title: "Restaurante frente al mar",
      price: 45,
      latitude: 36.506,
      longitude: -4.892,
      category: "Food",
    },
  ];

  return (
    <ExperienceMap
      places={places}
      onOpenDetails={(place) => {
        router.push({
          pathname: "/search-place",
          params: { id: place.id },
        });
      }}
    />
  );
}
