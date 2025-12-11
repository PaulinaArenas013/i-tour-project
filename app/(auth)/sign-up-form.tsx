import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft2, Eye, EyeSlash, Warning2 } from "iconsax-react-nativejs";
import {
  Text,
  View,
  useWindowDimensions,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Button, Input, IconProps } from "@ui-kitten/components";
import { useRouter } from "expo-router";
import { useState } from "react";
import LogoAzul from "../../assets/images/Bibiloteca-General/Logo-Azul.svg";

const styles = StyleSheet.create({
  button: {
    marginVertical: 4,
    borderRadius: 100,
    backgroundColor: "#196EEE",
  },
  buttonsContainer: {
    marginTop: 5,
    marginBottom: 32,
  },
  inputsContainer: {
    marginBottom: 5,
    paddingTop: 5,
  },
  input: {
    borderRadius: 100,
    paddingTop: 10,
    marginBottom: 12,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    marginBottom: 8,
  },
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
  captionContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  captionIcon: {
    width: 10,
    height: 10,
    marginRight: 5,
  },
  captionText: {
    fontSize: 12,
    fontWeight: "400",
    fontFamily: "opensans-regular",
    color: "#8F9BB3",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: "#FFFFFF",
  },
});

const SignUpForm = () => {
  const { width } = useWindowDimensions();
  const logoSize = Math.min(width * 0.55, 100);
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const toggleSecureEntry = (): void => {
    setSecureTextEntry((prev) => !prev);
  };

  const renderPasswordIcon = (props: IconProps): React.ReactElement => (
    <TouchableWithoutFeedback onPress={toggleSecureEntry}>
      {secureTextEntry ? (
        <EyeSlash size={20} color="#8F9BB3" />
      ) : (
        <Eye size={20} color="#8F9BB3" />
      )}
    </TouchableWithoutFeedback>
  );

  const renderCaption = (): React.ReactElement => (
    <View style={styles.captionContainer}>
      <Warning2 size={12} color="#8F9BB3" style={styles.captionIcon} />
      <Text style={styles.captionText}>Should contain at least 8 symbols</Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View>
            <TouchableOpacity
              onPress={() => router.back()}
              style={{
                marginBottom: 16,
                width: 34,
                height: 34,
                justifyContent: "center",
              }}
            >
              <ArrowLeft2 size={32} color="#099EFC" variant="Outline" />
            </TouchableOpacity>

            <LogoAzul
              width={logoSize}
              height={logoSize}
              style={{ marginBottom: 24 }}
            />

            <Text style={styles.title}>Registro</Text>
            <Text style={styles.subtitle}>
              Complete los siguientes campos para continuar
            </Text>

            <View style={styles.inputsContainer}>
              <Input
                style={styles.input}
                placeholder="Introduzca su nombre(s)"
                label="Nombre(s)"
                value={firstName}
                onChangeText={setFirstName}
              />
              <Input
                style={styles.input}
                placeholder="Introduzca su apellido(s)"
                label="Apellido(s)"
                value={lastName}
                onChangeText={setLastName}
              />
              <Input
                style={styles.input}
                placeholder="Introduzca su número de celular"
                label="Número de celular"
                value={phone}
                onChangeText={setPhone}
              />
              <Input
                style={styles.input}
                placeholder="Introduzca su correo electrónico"
                label="Correo electrónico"
                value={email}
                onChangeText={setEmail}
              />
              <Input
                value={password}
                label="Contraseña"
                placeholder="Introduzca su contraseña"
                caption={renderCaption}
                accessoryRight={renderPasswordIcon}
                secureTextEntry={secureTextEntry}
                onChangeText={setPassword}
                style={styles.input}
              />
            </View>

            <View style={styles.buttonsContainer}>
              <Button
                style={styles.button}
                appearance="filled"
                status="primary"
                onPress={() => console.log("Click en botón de registro")}
              >
                Registrarse
              </Button>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpForm;
