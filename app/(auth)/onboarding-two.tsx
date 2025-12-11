import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LogoBlanco from "../../assets/images/Biblioteca-General/Logo-Blanco.svg";
import Img6 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1003.png";
import Img12 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1004.png";
import Img11 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1005.png";
import Img10 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1006.png";
import Img9 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1009.png";
import Img8 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1010.png";
import Img7 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1011.png";
import Img5 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1012.png";
import Img4 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1013.png";
import Img3 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1014.png";
import Img2 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1015.png";
import Img1 from "../../assets/images/Onboarding/onboarding-two/Rectangle 1016.png";


import { ArrowRight2 } from "iconsax-react-nativejs";

// --- CONFIGURACIÓN DE ESTILOS Y ASSETS ---
const BG_COLOR = "#3BB2FD";

const OnboardingTwo = () => {
  const router = useRouter();
  const { height } = useWindowDimensions();

  // 🔹 Animaciones por columna
  const col1Anim = useRef(new Animated.Value(0)).current;
  const col2Anim = useRef(new Animated.Value(0)).current;
  const col3Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createLoop = (
      animatedValue: Animated.Value,
      offset: number,
      duration = 12000,
      delay = 0
    ) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animatedValue, {
            toValue: -offset,
            duration,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
        ])
      ).start();

    createLoop(col1Anim, COL1_OFFSET, 12000, 0);
    createLoop(col2Anim, COL2_OFFSET, 12000, 0);
    createLoop(col3Anim, COL3_OFFSET, 12000, 0);
  }, [col1Anim, col2Anim, col3Anim]);

  const handleNext = () => {
    router.push("/(auth)/onboarding-three");
  };

  const TOTAL_STEPS = 3;
  const CURRENT_STEP = 2;
  const progress = CURRENT_STEP / TOTAL_STEPS;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* 🔵 BLOQUE SUPERIOR: Columnas de imágenes animadas */}
        <View style={styles.imagesWrapper}>
          <View style={styles.imagesGrid}>
            {/* Columna izquierda */}
            <Animated.View
              style={[styles.column, { transform: [{ translateY: col1Anim }] }]}
            >
              {/* PRIMER CONJUNTO */}
              <Image source={Img1} style={styles.ovalImage} />
              <Image source={Img2} style={styles.ovalImage} />
              <Image source={Img3} style={styles.ovalImage} />
              <Image source={Img4} style={styles.ovalImage} />
              {/* DUPLICADO */}
              <Image source={Img1} style={styles.ovalImage} />
              <Image source={Img2} style={styles.ovalImage} />
              <Image source={Img3} style={styles.ovalImage} />
              <Image source={Img4} style={styles.ovalImage} />
            </Animated.View>

            {/* Columna central */}
            <Animated.View
              style={[styles.column, { transform: [{ translateY: col2Anim }] }]}
            >
              {/* PRIMER CONJUNTO */}
              <Image source={Img6} style={styles.ovalImage} />
              <View style={styles.logoCircle}>
                <LogoBlanco width={50} height={50} />
              </View>
              <Image source={Img7} style={styles.ovalImage} />
              <Image source={Img8} style={styles.ovalImage} />
              <Image source={Img9} style={styles.ovalImage} />
              {/* DUPLICADO */}
              <Image source={Img6} style={styles.ovalImage} />
              <View style={styles.logoCircle}>
                <LogoBlanco width={50} height={50} />
              </View>
              <Image source={Img7} style={styles.ovalImage} />
              <Image source={Img8} style={styles.ovalImage} />
              <Image source={Img9} style={styles.ovalImage} />
            </Animated.View>

            {/* Columna derecha */}
            <Animated.View
              style={[styles.column, { transform: [{ translateY: col3Anim }] }]}
            >
              {/* PRIMER CONJUNTO */}
              <Image source={Img10} style={styles.ovalImage} />
              <Image source={Img5} style={styles.ovalImage} />
              <Image source={Img11} style={styles.ovalImage} />
              <Image source={Img12} style={styles.ovalImage} />
              {/* DUPLICADO */}
              <Image source={Img10} style={styles.ovalImage} />
              <Image source={Img5} style={styles.ovalImage} />
              <Image source={Img11} style={styles.ovalImage} />
              <Image source={Img12} style={styles.ovalImage} />
            </Animated.View>
          </View>

          {/* 🔹 Degradado para que se “pierdan” hacia el azul */}
          <LinearGradient
            colors={["transparent", BG_COLOR]}
            style={[
              styles.fadeGradient,
              { left: -24, right: -24, height: height * 0.32 },
            ]}
            pointerEvents="none"
          />
        </View>

        {/* Texto (título + subtítulo) */}
                <View style={styles.textContainer}>
                  <Text style={styles.title}>Navegación simplificada</Text>
                  <Text style={styles.subtitle}>
                    Ubicación en tiempo real, guarda tus lugares favoritos, reserva al instante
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

export default OnboardingTwo;

// --- ESTILOS Y CONSTANTES ---
const OVAL_WIDTH = 90;
const OVAL_HEIGHT = 150;
const MARGIN = 16;
const LOGO_HEIGHT = 80;

// Columna 1 (4 imágenes): 4 * 150px (imágenes) + 4 * 16px (márgenes)
const COL1_OFFSET = 4 * OVAL_HEIGHT + 4 * MARGIN;

// Columna 2 (4 imágenes + 1 logo): 4 * 150px + 80px (logo) + 5 * 16px (márgenes)
const COL2_OFFSET = 4 * OVAL_HEIGHT + LOGO_HEIGHT + 5 * MARGIN;

// Columna 3 (2 imágenes): 2 * 150px + 2 * 16px (márgenes)
const COL3_OFFSET = 2 * OVAL_HEIGHT + 2 * MARGIN;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 32,
    backgroundColor: BG_COLOR,
  },

  // 🔹 Wrapper de las imágenes (manda en el layout)
  imagesWrapper: {
    flex: 6, // 👉 ~2/3 de la pantalla
    overflow: "hidden",
    position: "relative",
  },

  // 🔹 GRID de 3 columnas
  imagesGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    height: "100%",
  },
  column: {
    alignItems: "center",
    width: OVAL_WIDTH,
  },

  // 🔹 Imagen ovalada
  ovalImage: {
    width: OVAL_WIDTH,
    height: OVAL_HEIGHT,
    borderRadius: 999,
    marginBottom: 16,
  },

  // 🔹 Círculo con logo en la columna central
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: BG_COLOR,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },

  // 🔹 Degradado inferior
  fadeGradient: {
    position: "absolute",
    bottom: 0,
  },

  // 🔹 Texto
  textBlock: {
    flex: 2, 
    justifyContent: "center",
    marginBottom: 16,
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
