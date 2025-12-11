import * as eva from "@eva-design/eva";
import { ApplicationProvider, Button, Layout } from "@ui-kitten/components";
import { useRouter } from "expo-router";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Index = () => {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const logoSize = Math.min(width * 2, 275);

  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      <SafeAreaView style={styles.safeArea}>
        <Layout style={styles.container} level="1">
          {/* Logo centrado arriba */}
          <View style={styles.logoWrapper}>
            <Image
              source={require("../assets/images/Biblioteca-General/Logo-Blanco.png")}
              style={{
                width: logoSize,
                height: logoSize,
                marginBottom: 200,
                marginTop: 100,
              }}
              resizeMode="contain"
            />
          </View>

          {/* Textos alineados a la izquierda */}
          <Text style={styles.subtitle}>Planea tus </Text>
          <Text style={styles.title}>Recuerdos {"\n"} & Emociones </Text>

          {/* Botón full width dentro del contenedor */}
          <Button
            style={styles.button}
            appearance="filled"
            onPress={() => router.push("/onboarding-two")}
          >
            Explore
          </Button>

          {/* Links de texto debajo */}
          <View style={styles.linksRow}>
            <TouchableOpacity onPress={() => router.push("/sign-in")}>
              <Text style={styles.linkText}>Iniciar sesión</Text>
            </TouchableOpacity>

            <Text style={styles.separatorText}>ó</Text>

            <TouchableOpacity onPress={() => router.push("/sign-up")}>
              <Text style={styles.linkText}>Registrarse</Text>
            </TouchableOpacity>
          </View>
        </Layout>
      </SafeAreaView>
    </ApplicationProvider>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#3BB2FD",
  },
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "stretch",
    backgroundColor: "transparent",
    paddingBottom: 60,
    paddingLeft: 20,
    paddingRight: 20,
  },
  logoWrapper: {
    alignItems: "center",
  },
  button: {
    marginTop: 24,
    marginVertical: 4,
    borderRadius: 100,
    alignSelf: "stretch",
  },
  linksRow: {
    flexDirection: "row",
    marginTop: 50,
    justifyContent: "center",
  },
  linkText: {
    color: "#FFFFFF",
    textDecorationLine: "underline",
    fontSize: 15,
    marginHorizontal: 8,
  },
  separatorText: {
    color: "#FFFFFF",
    fontSize: 15,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 24,
    fontWeight: "regular",
    color: "#FFFFFF",
    marginBottom: 8,
  },
});

export default Index;
