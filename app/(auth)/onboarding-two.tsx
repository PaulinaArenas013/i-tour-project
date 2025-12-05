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
import LogoBlanco from "../../assets/images/Bibiloteca-General/Logo-Blanco.svg";
import Img6 from "../../assets/images/onboarding-two/Frame 1000000887.png";
import Img10 from "../../assets/images/onboarding-two/Rectangle 1006.png";
import Img9 from "../../assets/images/onboarding-two/Rectangle 1009.png";
import Img8 from "../../assets/images/onboarding-two/Rectangle 1010.png";
import Img7 from "../../assets/images/onboarding-two/Rectangle 1011.png";
import Img5 from "../../assets/images/onboarding-two/Rectangle 1012.png";
import Img4 from "../../assets/images/onboarding-two/Rectangle 1013.png";
import Img3 from "../../assets/images/onboarding-two/Rectangle 1014.png";
import Img2 from "../../assets/images/onboarding-two/Rectangle 1015.png";
import Img1 from "../../assets/images/onboarding-two/Rectangle 1016.png";

// --- CONFIGURACIÓN DE ESTILOS Y ASSETS ---
const BG_COLOR = "#3BB2FD";

const OnboardingTwo = () => {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  // 🔹 Animaciones por columna
  const col1Anim = useRef(new Animated.Value(0)).current;
  const col2Anim = useRef(new Animated.Value(0)).current;
  const col3Anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createLoop = (
      animatedValue: Animated.Value,
      offset: number,
      duration = 12000, // ✅ Duración más larga para que se mueva más lento
      delay = 0
    ) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay), // Mover la columna hacia ARRIBA (al offset completo)
          Animated.timing(animatedValue, {
            toValue: -offset, // Utiliza el offset calculado
            duration: duration,
            easing: Easing.linear, // ✅ Crucial para movimiento constante
            useNativeDriver: true,
          }), // ❌ ELIMINAR el Animated.timing para 'toValue: 0'. Animated.loop lo reiniciará instantáneamente.
        ])
      ).start(); // Creamos los bucles con los offsets calculados

    createLoop(col1Anim, COL1_OFFSET, 12000, 0);
    createLoop(col2Anim, COL2_OFFSET, 14000, 800);
    createLoop(col3Anim, COL3_OFFSET, 13000, 400);
  }, [col1Anim, col2Anim, col3Anim]);

  return (
    <SafeAreaView style={styles.safeArea}>
      {" "}
      <View style={styles.container}>
        {/* 🔵 BLOQUE SUPERIOR: Columnas de imágenes animadas */}{" "}
        <View style={[styles.imagesWrapper, { height: height * 0.4 }]}>
          {" "}
          <View style={styles.imagesGrid}>
            {/* Columna izquierda */}{" "}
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
              <Image source={Img4} style={styles.ovalImage} />{" "}
            </Animated.View>
            {/* Columna central */}{" "}
            <Animated.View
              style={[styles.column, { transform: [{ translateY: col2Anim }] }]}
            >
              {/* PRIMER CONJUNTO */}
              <Image source={Img6} style={styles.ovalImage} />{" "}
              <View style={styles.logoCircle}>
                <Text>
                  <LogoBlanco width={40} height={40} />
                </Text>
              </View>
              <Image source={Img7} style={styles.ovalImage} />
              <Image source={Img8} style={styles.ovalImage} />
              <Image source={Img9} style={styles.ovalImage} />
              {/* DUPLICADO */}
              <Image source={Img6} style={styles.ovalImage} />{" "}
              <View style={styles.logoCircle}>
                <Text>
                  <LogoBlanco width={40} height={40} />
                </Text>
              </View>
              <Image source={Img7} style={styles.ovalImage} />
              <Image source={Img8} style={styles.ovalImage} />
              <Image source={Img9} style={styles.ovalImage} />{" "}
            </Animated.View>
            {/* Columna derecha */}{" "}
            <Animated.View
              style={[styles.column, { transform: [{ translateY: col3Anim }] }]}
            >
              {/* PRIMER CONJUNTO */}
              <Image source={Img10} style={styles.ovalImage} />
              <Image source={Img5} style={styles.ovalImage} />
              {/* DUPLICADO */}
              <Image source={Img10} style={styles.ovalImage} />
              <Image source={Img5} style={styles.ovalImage} />{" "}
            </Animated.View>{" "}
          </View>
          {/* 🔹 Degradado para que se “pierdan” hacia el azul */}
          <LinearGradient
            colors={["transparent", BG_COLOR]} // De transparente a tu color de fondo
            style={[
              styles.fadeGradient,
              { left: -24, right: -24, height: height * 0.15 },
            ]}
            pointerEvents="none"
          />
        </View>
        {/* 🔵 TEXTO */}
        <View style={styles.textBlock}>
          <Text style={styles.title}>Navegación {"\n"} Simplificada</Text>
          <Text style={styles.subtitle}>
            Ubicación en tiempo real, guarda tus lugares favoritos, reserva al
            instante
          </Text>
        </View>
        {/* 🔵 FOOTER: indicador + botón Next */}
        <View style={styles.footer}>
          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotInactive]} />
            <View style={[styles.dot, styles.dotActive]} />{" "}
            {/* Pantalla activa */}
            <View style={[styles.dot, styles.dotInactive]} />
          </View>

          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => router.push("next-screen")} // Reemplaza 'next-screen'
          >
            <Text style={styles.nextText}>Next</Text>
            {/* Reemplazar con <ArrowRight2 size={18} color="#FFFFFF" style={{ marginLeft: 6 }} /> */}
            <Text style={{ color: "#FFFFFF", marginLeft: 6, fontSize: 18 }}>
              →
            </Text>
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
const MARGIN = 16; // Margen inferior de las imágenes
const LOGO_HEIGHT = 80;
// --- CÁLCULO DE OFFSET (Altura de un solo bloque de contenido en cada columna) ---

// Columna 1 (4 imágenes): 4 * 150px (imágenes) + 4 * 16px (márgenes)
const COL1_OFFSET = 4 * OVAL_HEIGHT + 4 * MARGIN; // 664

// Columna 2 (4 imágenes + 1 logo): 4 * 150px + 80px (logo) + 5 * 16px (márgenes)
const COL2_OFFSET = 4 * OVAL_HEIGHT + LOGO_HEIGHT + 5 * MARGIN; // 760

// Columna 3 (2 imágenes): 2 * 150px + 2 * 16px (márgenes)
const COL3_OFFSET = 2 * OVAL_HEIGHT + 2 * MARGIN; // 332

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
    justifyContent: "space-between", // Para empujar el texto y el footer
  },

  // 🔹 Wrapper de las imágenes
  imagesWrapper: {
    // height se define en línea con useWindowDimensions
    overflow: "hidden", // ¡Clave para recortar las imágenes que se salen!
    position: "relative",
  },

  // 🔹 GRID de 3 columnas
  imagesGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    height: "100%", // Asegura que la cuadrícula ocupe el espacio del wrapper
  },
  column: {
    alignItems: "center",
    width: OVAL_WIDTH,
  },

  // 🔹 Imagen ovalada
  ovalImage: {
    width: OVAL_WIDTH,
    height: OVAL_HEIGHT,
    // Usamos un valor alto para garantizar la forma ovalada si la imagen no es perfecta
    borderRadius: 999,
    marginBottom: 16,
    // El 'overflow: "hidden"' lo proporciona el padre 'imagesWrapper' si las imágenes son más grandes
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
    // Los valores negativos compensan el paddingHorizontal del container
    // Así el gradiente va de borde a borde de la pantalla.
    bottom: 0,
  },

  // 🔹 Texto
  textBlock: {
    // marginTop: 'auto', // Esto lo maneja el 'justifyContent: space-between' del container
    marginBottom: 32,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#E6F4FF",
  },

  // 🔹 Footer
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  // dots
  dots: {
    flexDirection: "row",
    alignItems: "center",
  },
  dot: {
    width: 22,
    height: 4,
    borderRadius: 999,
    marginRight: 6,
  },
  dotInactive: {
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  dotActive: {
    backgroundColor: "#FFFFFF",
  },

  // botón Next
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#196EEE", // Azul más fuerte para el botón
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 999,
  },
  nextText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },
});
