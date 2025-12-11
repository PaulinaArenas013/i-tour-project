import { SafeAreaView } from "react-native-safe-area-context";
import React, { useEffect, useRef } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
  Easing,
} from "react-native";

import { useRouter } from "expo-router";
import { ArrowRight2, CalendarTick } from "iconsax-react-nativejs";

// Ajusta estas rutas a tus assets reales
import LogoBlanco from "../../assets/images/Biblioteca-General/Logo-Blanco.png";
import ClimbImage from "../../assets/images/Onboarding/climb.jpg";
import TentsImage from "../../assets/images/Onboarding/tents.jpg";

// SVGs decorativos (ajusta nombres y rutas reales de tus SVG)
import HeroShape from "../../assets/images/Onboarding/Form.svg";
import ArrowCurve from "../../assets/images/Onboarding/Arrow.svg";
import Sunburst from "../../assets/images/Onboarding/Form2.svg";
import Landscape from "../../assets/images/Onboarding/Label-landscape.svg";

const TOTAL_STEPS = 3;
const CURRENT_STEP = 3;

const OnboardingScreenThree = () => {
  const router = useRouter();
  const progress = CURRENT_STEP / TOTAL_STEPS;

  // 🔹 Animaciones
  const floatAnim = useRef(new Animated.Value(0)).current;     // tarjetas
  const rotateAnim = useRef(new Animated.Value(0)).current;    // sunburst

  useEffect(() => {
    // 1) Flotado suave (sube/baja)
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -8,           // cuantos px se mueve hacia arriba
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 2) Rotación continua 360° cada 2s
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 4000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, [floatAnim, rotateAnim]);

  // Interpolación para convertir 0–1 en 0deg–360deg
  const sunburstRotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const handleNext = () => {
    router.push("/(auth)/onboarding-one");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.container}>
        {/* Logo arriba centrado */}
        <View style={styles.logoContainer}>
          <Image
            source={LogoBlanco}
            style={{ width: 107, height: 59 }}
            resizeMode="contain"
          />
        </View>

        {/* Hero: shape + tarjetas + decoraciones */}
        <View style={styles.heroWrapper}>
          {/* Forma curva de fondo */}
          <HeroShape width="110%" height="100%" style={styles.heroShape} />

          {/* Tarjeta superior (escalador) */}
          <Animated.View
            style={[
              styles.cardBase,
              styles.cardFront,
              styles.cardTop,
              { transform: [{ translateY: floatAnim }] }, // 🔹 flotando
            ]}
          >
            <Image
              source={ClimbImage}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={[styles.chip, styles.chipLeft]}>
              <CalendarTick
                size={16}
                color="#141414"
                style={{ marginRight: 6 }}
              />
              <Text style={styles.chipText}>Reserva</Text>
            </View>
          </Animated.View>

          {/* Tarjeta inferior (carpas) */}
          <Animated.View
            style={[
              styles.cardBase,
              styles.cardBack,
              styles.cardBottom,
              { transform: [{ translateY: Animated.multiply(floatAnim, -1) }] }, 
              // 🔹 misma animación pero invertida para que floten distinto
            ]}
          >
            <Image
              source={TentsImage}
              style={styles.cardImage}
              resizeMode="cover"
            />
            <View style={[styles.chip, styles.chipRight]}>
              <Landscape width={16} height={16} style={{ marginRight: 6 }} />
              <Text style={styles.chipText}>Explora</Text>
            </View>
          </Animated.View>

          {/* Sunburst / figura radial con rotación */}
          <Animated.View
            style={[
              styles.sunburst,
              {
                transform: [{ rotate: sunburstRotate }], // 🔹 gira 360°
              },
            ]}
          >
            <Sunburst width={60} height={60} />
          </Animated.View>

          {/* Flecha curva */}
          <ArrowCurve width={80} height={106} style={styles.arrowCurve} />
        </View>

        {/* Texto (título + subtítulo) */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Reserva tu{"\n"}nueva experiencia</Text>
          <Text style={styles.subtitle}>
            Explora actividades, restaurantes, hospedajes, etc.
          </Text>
        </View>

        {/* Footer: progress bar + botón Next */}
        <View style={styles.footer}>
          <View style={styles.progressWrapper}>
            <View style={styles.progressBackground}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress * 100}%` },
                ]}
              />
            </View>
          </View>

          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>Next</Text>
            <ArrowRight2 size={18} color="#FFFFFF" style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OnboardingScreenThree;

const CARD_BORDER_RADIUS = 24;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#3BB2FD",
  },
  container: {
    flex: 1,
    backgroundColor: "#3BB2FD",
    paddingTop: 16,
    paddingBottom: 24,
    paddingHorizontal: 24,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 16,
    marginTop: 20,
  },
  heroWrapper: {
    flex: 1,
    maxHeight: 380,
    marginBottom: 24,
    marginHorizontal: -24,
    justifyContent: "center",
    alignItems: "center",
  },
  heroShape: {
    position: "absolute",
    top: 0,
    left: -20,
  },
  cardBase: {
    position: "absolute",
    borderRadius: CARD_BORDER_RADIUS,
    overflow: "hidden",
    backgroundColor: "#000",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  cardFront: {
    width: 188,
    height: 182,
    zIndex: 2,
    elevation: 8,
  },
  cardBack: {
    width: 221,
    height: 213,
  },
  cardTop: {
    top: 50,
    left: 30,
  },
  cardBottom: {
    bottom: 40,
    right: 40,
    transform: [{ rotate: "7.54deg" }],
  },
  cardImage: {
    width: "100%",
    height: "100%",
  },
  chip: {
    position: "absolute",
    bottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: "#E7FF4D",
    flexDirection: "row",
    alignItems: "center",
  },
  chipLeft: {
    left: 12,
  },
  chipRight: {
    right: 12,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#141414",
  },
  sunburst: {
    position: "absolute",
    top: 70,
    right: 100,
    zIndex: 2,
    elevation: 8,
  },
  arrowCurve: {
    position: "absolute",
    left: 40,
    bottom: 20,
    transform: [{ rotate: "-7.5deg" }],
  },
  textContainer: {
    marginBottom: 24,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#E6F4FF",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  progressWrapper: {
    flex: 1,
    marginRight: 80,
  },
  progressBackground: {
    height: 3,
    borderRadius: 4,
    backgroundColor: "#1D7096",
    overflow: "hidden",
  },
  progressFill: {
    height: 3,
    borderRadius: 4,
    backgroundColor: "#FFFFFF",
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#196EEE",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
});
