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
  Alert,
  ActivityIndicator,
} from "react-native";
import { Button, Input, IconProps } from "@ui-kitten/components";
import { useRouter } from "expo-router";
import { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { REGISTER_USER } from "../../graphql/mutations";
import LogoAzul from "../../assets/images/Biblioteca-General/Logo-Azul.svg";

// Tipos TypeScript para la respuesta
interface UserType {
  id: string;
  name: string;
}

interface RegisterUserData {
  registerUser: {
    id: string;
    name: string;
    email: string;
    phone?: string;
    isActive: boolean;
    userType: UserType;
    createdAt: string;
  };
}

interface RegisterUserInput {
  input: {
    userTypeId: number;
    name: string;
    email: string;
    password: string;
    phone: string;
  };
}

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
  errorText: {
    fontSize: 12,
    color: "#FF3D71",
    marginTop: -8,
    marginBottom: 8,
    marginLeft: 16,
  },
});

const SignUpForm = () => {
  const { width } = useWindowDimensions();
  const logoSize = Math.min(width * 0.55, 100);
  const router = useRouter();

  const [completeName, setCompleteName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  // Validaciones
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });

  // 🎯 Apollo Client - useMutation con tipos
  const [registerUser, { loading }] = useMutation<RegisterUserData, RegisterUserInput>(
    REGISTER_USER,
    {
      onCompleted: (data: RegisterUserData) => {
        // Registro exitoso
        Alert.alert(
          "¡Registro exitoso!",
          `Bienvenido ${data.registerUser.name}. Tu cuenta ha sido creada.`,
          [
            {
              text: "Iniciar sesión",
              onPress: () => router.back(),
            },
          ]
        );

        // Limpiar formulario
        setCompleteName("");
        setPhone("");
        setEmail("");
        setPassword("");
        setErrors({ name: "", phone: "", email: "", password: "" });
      },

      onError: (error: unknown) => {
        const e = error as any;
        console.log(e?.message);
        console.log(e?.graphQLErrors);
        console.log(e?.networkError);
      }
    }
  );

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
      <Text style={styles.captionText}>Debe contener al menos 8 caracteres</Text>
    </View>
  );

  // Validar campos
  const validateFields = (): boolean => {
    const newErrors = {
      name: "",
      phone: "",
      email: "",
      password: "",
    };

    let isValid = true;

    if (!completeName.trim()) {
      newErrors.name = "El nombre completo es requerido";
      isValid = false;
    }

    if (!phone.trim()) {
      newErrors.phone = "El número de celular es requerido";
      isValid = false;
    } else if (!/^\d{10}$/.test(phone.replace(/[-\s]/g, ""))) {
      newErrors.phone = "Ingrese un número válido de 10 dígitos";
      isValid = false;
    }

    if (!email.trim()) {
      newErrors.email = "El correo electrónico es requerido";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Ingrese un correo válido";
      isValid = false;
    }

    if (!password) {
      newErrors.password = "La contraseña es requerida";
      isValid = false;
    } else if (password.length < 8) {
      newErrors.password = "La contraseña debe tener al menos 8 caracteres";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Función para registrar usuario
  const handleRegister = async () => {
    if (!validateFields()) {
      Alert.alert(
        "Error de validación",
        "Por favor, corrige los errores en el formulario"
      );
      return;
    }

    try {
      await registerUser({
        variables: {
          input: {
            userTypeId: 1, // 1 = USUARIO normal
            name: completeName.trim(),
            email: email.trim().toLowerCase(),
            password: password,
            phone: phone.trim(),
          },
        },
      });
    } catch (err) {
      // Los errores se manejan en onError
      console.error("Error capturado:", err);
    }
  };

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
                placeholder="Introduzca su nombre completo"
                label="Nombre completo"
                value={completeName}
                onChangeText={(text) => {
                  setCompleteName(text);
                  if (errors.name) setErrors({ ...errors, name: "" });
                }}
                status={errors.name ? "danger" : "basic"}
                disabled={loading}
              />
              {errors.name ? (
                <Text style={styles.errorText}>{errors.name}</Text>
              ) : null}

              <Input
                style={styles.input}
                placeholder="Introduzca su número de celular"
                label="Número de celular"
                value={phone}
                onChangeText={(text) => {
                  setPhone(text);
                  if (errors.phone) setErrors({ ...errors, phone: "" });
                }}
                keyboardType="phone-pad"
                status={errors.phone ? "danger" : "basic"}
                disabled={loading}
              />
              {errors.phone ? (
                <Text style={styles.errorText}>{errors.phone}</Text>
              ) : null}

              <Input
                style={styles.input}
                placeholder="Introduzca su correo electrónico"
                label="Correo electrónico"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) setErrors({ ...errors, email: "" });
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                status={errors.email ? "danger" : "basic"}
                disabled={loading}
              />
              {errors.email ? (
                <Text style={styles.errorText}>{errors.email}</Text>
              ) : null}

              <Input
                value={password}
                label="Contraseña"
                placeholder="Introduzca su contraseña"
                caption={renderCaption}
                accessoryRight={renderPasswordIcon}
                secureTextEntry={secureTextEntry}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) setErrors({ ...errors, password: "" });
                }}
                style={styles.input}
                status={errors.password ? "danger" : "basic"}
                disabled={loading}
              />
              {errors.password ? (
                <Text style={styles.errorText}>{errors.password}</Text>
              ) : null}
            </View>

            <View style={styles.buttonsContainer}>
              <Button
                style={styles.button}
                appearance="filled"
                status="primary"
                onPress={handleRegister}
                disabled={loading}
                accessoryLeft={
                  loading
                    ? () => <ActivityIndicator size="small" color="#FFFFFF" />
                    : undefined
                }
              >
                {loading ? "Registrando..." : "Registrarse"}
              </Button>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpForm;