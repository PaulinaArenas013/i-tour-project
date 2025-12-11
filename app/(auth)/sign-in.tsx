import * as eva from "@eva-design/eva";
import {
  ApplicationProvider,
  Button,
  Input,
  Layout,
} from "@ui-kitten/components";
import { useRouter } from "expo-router";
import { ArrowLeft2, Eye, EyeSlash } from "iconsax-react-nativejs";
import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Logo from "../../assets/images/Biblioteca-General/Logo-Azul.svg";
import GoogleLogo from "../../assets/images/SignUp-Images/Google-Logo.svg";

const SignIn = () => {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const logoSize = Math.min(width * 0.55, 140);

  const GoogleIcon = () => <GoogleLogo width={24} height={24} />;

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);


  const EyeIcon = () => (
    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
      {showPassword ? (
        <Eye size={22} color="#3BB2FD" variant="Bold" />
      ) : (
        <EyeSlash size={22} color="#3BB2FD" variant="Bold" />
      )}
    </TouchableOpacity>
  );

  return (
    <ApplicationProvider {...eva} theme={eva.light}>
      <SafeAreaView style={styles.safeArea}>
        <Layout style={styles.container}>

          {/* BACK BUTTON */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              marginBottom: 5,
              justifyContent: "center",
            }}
          >
            <ArrowLeft2 size={32} color="#3BB2FD" variant="Outline" />
          </TouchableOpacity>

          {/* LOGO */}
          <Logo
            width={logoSize}
            height={logoSize}
            style={{
              marginBottom: 5,
              marginTop: 5,
            }}
          />

           {/* TITLES */}
          <Text
            style={{
              fontSize: 30,
              fontWeight: "800",
              color: "#3BB2FD",
              marginBottom: 4,
            }}
          >
            Iniciar Sesión
          </Text>
          <Text
            style={{
              fontSize: 30,
              fontWeight: "800",
              color: "#3BB2FD",
              marginBottom: 2,
            }}
          >
            ¡Bienvenido de nuevo!
          </Text>
          <Text
            style={{
              fontSize: 22,
              fontWeight: "400",
              color: "#808080",
              marginBottom: 8,
            }}
          >
            Por favor introduzca sus datos
          </Text>

          {/* INPUT EMAIL */}
          <Input
            placeholder="Ingresa tu correo electrónico"
            label="Correo"
            value={email}
            onChangeText={(nextValue) => setEmail(nextValue)}
            style={styles.input}
            textStyle={styles.inputText}
          />

          {/* INPUT PASSWORD */}
          <Input
            placeholder="Ingresa tu contraseña"
            label="Contraseña"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(nextValue) => setPassword(nextValue)}
            accessoryRight={EyeIcon}
            style={styles.input}
            textStyle={styles.inputText}
          />

          {/* FORGOT PASSWORD */}
          <View style={{ marginTop: 5 }}>
            <TouchableOpacity onPress={() => router.push("/sign-in")}>
              <Text style={styles.forgot}>Olvidé mi contraseña</Text>
            </TouchableOpacity>
          </View>

          {/* PRIMARY BUTTON */}
          <Button
            style={styles.button}
            appearance="filled"
            onPress={() => router.push("/sign-up")}
          >
            Iniciar sesión
          </Button>

          {/* DIVIDER */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* GOOGLE BUTTON */}
          <Button
            style={styles.button}
            accessoryLeft={GoogleIcon}
            appearance="ghost"
            status="basic"
            onPress={() => console.log("Click en botón de registro con Google")}
          >
            Continuar con Google
          </Button>

        </Layout>
      </SafeAreaView>
    </ApplicationProvider>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    gap: 10,
  },
  forgot: {
    color: "#808080",
    fontSize: 14,
    textAlign: "right",
    textDecorationLine: "underline",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 15,
    marginBottom: 3,
  },
  dividerLine: {
    flex: 1,
    height: 2,
    backgroundColor: "#808080",
    opacity: 0.5,
  },
  dividerText: {
    marginHorizontal: 14,
    color: "#808080",
    fontSize: 16,
    fontWeight: "bold",
  },
  button: {
    alignSelf: "center",
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 90,
    marginTop: 20,
  },
  input: {
    borderRadius: 100,
    overflow: "hidden",
    paddingVertical: 16,
  },
  inputText: {
    fontFamily: "font-mono",
    fontSize: 16,
    color: "#000000",
  },
  //revisar detallles  en  lógica de consumo de API
});

export default SignIn;
