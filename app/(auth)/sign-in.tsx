import * as eva from "@eva-design/eva";
import {
  ApplicationProvider,
  Button,
  Input,
  IconProps,
} from "@ui-kitten/components";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft2, Eye, EyeSlash } from "iconsax-react-nativejs";
import {
  Text,
  View,
  useWindowDimensions,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Logo from "../../assets/images/Biblioteca-General/Logo-Azul.svg";
import GoogleLogo from "../../assets/images/SignUp-Images/Google-Logo.svg";
import { LOGIN } from "../../graphql/mutations";

const SignIn = () => {
  const { width } = useWindowDimensions();
  const logoSize = Math.min(width * 0.55, 140);
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(true);
  const [loading, setLoading] = useState(false);

  const [login, { error }] = useMutation(LOGIN, {
    onCompleted: async (data: any) => {
      await AsyncStorage.setItem("token", data.login.token);

      const hasCompletedOnboarding = await AsyncStorage.getItem(
        "onboardingCompleted",
      );

      if (!hasCompletedOnboarding) {
        await AsyncStorage.setItem("onboardingCompleted", "true");
        router.replace("/onboarding-one");
      } else {
        router.replace("/(root)/(tabs)");
      }
    },
    onError: (error) => {
      Alert.alert("Error", error.message || "Credenciales inválidas");
    },
  });

  const toggleSecureEntry = () => setShowPassword(!showPassword);

  const renderPasswordIcon = (props: IconProps) => (
    <TouchableWithoutFeedback onPress={toggleSecureEntry}>
      {showPassword ? (
        <EyeSlash size={20} color="#8F9BB3" />
      ) : (
        <Eye size={20} color="#8F9BB3" />
      )}
    </TouchableWithoutFeedback>
  );

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Completa todos los campos");
      return;
    }
    try {
      setLoading(true);
      await login({ variables: { email, password } });
    } finally {
      setLoading(false);
    }
  };

  const GoogleIcon = () => <GoogleLogo width={24} height={24} />;

  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.scrollContent}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ArrowLeft2 size={32} color="#3BB2FD" variant="Outline" />
          </TouchableOpacity>

          <Logo width={logoSize} height={logoSize} style={styles.logo} />

          <Text style={styles.title}>Iniciar Sesión</Text>
          <Text style={styles.subtitle}>¡Bienvenido de nuevo!</Text>
          <Text style={styles.description}>Por favor introduzca sus datos</Text>

          <Input
            style={styles.input}
            placeholder="Ingresa tu correo electrónico"
            label="Correo"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            disabled={loading}
          />

          <Input
            style={styles.input}
            placeholder="Ingresa tu contraseña"
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={showPassword}
            accessoryRight={renderPasswordIcon}
            disabled={loading}
          />

          {error && <Text style={styles.error}>{error.message}</Text>}

          <TouchableOpacity onPress={() => Alert.alert("Próximamente")}>
            <Text style={styles.forgot}>Olvidé mi contraseña</Text>
          </TouchableOpacity>

          <Button
            style={styles.button}
            appearance="filled"
            status="primary"
            onPress={handleSignIn}
            disabled={loading}
            accessoryLeft={
              loading
                ? () => <ActivityIndicator size="small" color="#FFFFFF" />
                : undefined
            }
          >
            {loading ? "Iniciando..." : "Iniciar sesión"}
          </Button>

          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or</Text>
            <View style={styles.dividerLine} />
          </View>

          <Button
            style={styles.button}
            accessoryLeft={GoogleIcon}
            onPress={() => Alert.alert("Próximamente")}
            disabled={loading}
          >
            <Text style={{ color: "#000000" }}>Continuar con Google</Text>
          </Button>
        </View>
      </SafeAreaView>
    </ApplicationProvider>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 20 },
  backButton: {
    marginBottom: 16,
    width: 34,
    height: 34,
    justifyContent: "center",
  },
  logo: { marginBottom: 24 },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#099EFC",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: "#3B4054",
    marginBottom: 16,
    fontWeight: "400",
  },
  description: { fontSize: 16, color: "#808080", marginBottom: 24 },
  input: { borderRadius: 100, paddingTop: 10, marginBottom: 12 },
  forgot: {
    color: "#808080",
    fontSize: 14,
    textAlign: "right",
    marginTop: 8,
    textDecorationLine: "underline",
  },
  error: {
    fontSize: 12,
    color: "#FF3D71",
    marginTop: -8,
    marginBottom: 8,
    marginLeft: 16,
  },
  button: { marginVertical: 4, borderRadius: 100, backgroundColor: "#3BB2FD" },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  dividerLine: { flex: 1, height: 2, backgroundColor: "#808080", opacity: 0.5 },
  dividerText: {
    marginHorizontal: 14,
    color: "#808080",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default SignIn;
