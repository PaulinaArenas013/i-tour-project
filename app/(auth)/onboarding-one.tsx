import { useRouter } from "expo-router";
import { ArrowRight2 } from "iconsax-react-nativejs";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LogoBlanco from "../../assets/images/Biblioteca-General/Logo-Blanco.png";
import PrincipalImage from "../../assets/images/Onboarding/Onboarding-One-Principal.svg";

const TOTAL_STEPS = 3;
const CURRENT_STEP = 1;

const OnboardingScreenOne = () => {
  const router = useRouter();
  const progress = CURRENT_STEP / TOTAL_STEPS;

  const { width: screenWidth } = useWindowDimensions();

  const handleNext = () => {
    router.push("/(auth)/onboarding-two"); // Reemplaza con la ruta correcta de la siguiente pantalla
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.container}>
        {/* Logo arriba */}
        <View style={styles.logoContainer}>
          <Image
            source={LogoBlanco}
            style={{ width: 107, height: 59 }}
            resizeMode="contain"
          />
        </View>

        {/* Imagen principal SVG */}
        <View style={styles.svgContainer}>
          <PrincipalImage
            width={screenWidth * 1.4}
            height={300}
            preserveAspectRatio="xMidYMid slice"
          />
        </View>

        {/* Texto (título + subtítulo) */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Descubre {"\n"}nuevos destinos</Text>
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

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#3BB2FD",
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
    backgroundColor: "#3BB2FD",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 16,
    marginTop: 20,
  },
  svgContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    marginHorizontal: -24,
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

export default OnboardingScreenOne;