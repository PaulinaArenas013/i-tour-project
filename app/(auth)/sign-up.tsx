import { SafeAreaView } from "react-native-safe-area-context";
import { Sms, ArrowLeft2 } from "iconsax-react-nativejs";
import {
  Text,
  ImageBackground,
  View,
  Image,
  useWindowDimensions,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Button } from "@ui-kitten/components";
import { useRouter } from "expo-router";
import GoogleLogo from "../../assets/images/SignUp-Images/Google-Logo.svg";

const SmsIcon = () => <Sms size={24} color="#3BB2FD" variant="Bold" />;
const GoogleIcon = () => <GoogleLogo width={24} height={24} />;

const SignUp = () => {
  const { width } = useWindowDimensions();
  const logoSize = Math.min(width * 0.55, 100);
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
      <ImageBackground
        source={require("../../assets/images/SignUp-Images/SignUp-Background.jpg")}
        resizeMode="cover"
        style={{ flex: 1 }}
      >
        {/* Capa de overlay oscuro */}
        <View
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        />

        {/* Contenido */}
        <View style={{ flex: 1, paddingHorizontal: 20, paddingTop: 20 }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              marginBottom: 16,
              width: 34,
              height: 34,
              justifyContent: "center",
            }}
          >
            <ArrowLeft2 size={32} color="#FFFFFF" variant="Outline" />
          </TouchableOpacity>
          <Image
            source={require("../../assets/images/Biblioteca-General/Logo-Blanco.png")}
            style={{ width: logoSize, height: logoSize, marginBottom: 24 }}
            resizeMode="contain"
          />

          <Text style={styles.title}>Registro</Text>
          <Text style={styles.subtitle}>
            Elija un método de registro
          </Text>
          <View style={styles.buttonsContainer}>
            <Button
              style={styles.button}
              accessoryLeft={SmsIcon}
              appearance="ghost"
              status="basic"
              onPress={() => { (
                            router.push('/sign-up-form'))
              }}
            >
              Continuar con email
            </Button>

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>Or</Text>
              <View style={styles.dividerLine} />
            </View>

            <Button
              style={styles.button}
              accessoryLeft={GoogleIcon}
              appearance="ghost"
              status="basic"
              onPress={() =>
                console.log("Click en botón de registro con Google")
              }
            >
              Continuar con Google
            </Button>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  button: {
    marginVertical: 4,
    borderRadius: 100,
    backgroundColor: "#F5F9FE",
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: "center",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    marginBottom: 8,
  },
  dividerLine: {
    flex: 1,
    height: 2,
    backgroundColor: "#ffffff",
    opacity: 0.7,
  },
  dividerText: {
    marginHorizontal: 12,
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
   title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 16,
    fontWeight: "400",
  },
});

export default SignUp;
