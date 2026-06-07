import { useState } from "react";
import { Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { auth } from "../hooks/firebaseConfig"; // seu firebaseConfig.js
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

const AuthUser = () => {
  const navigation = useNavigation();

  const [conEmail, setConEmail] = useState("");
  const [conPassword, setConPassword] = useState("");
  const [conPasswordConfirm, setConPasswordConfirm] = useState("");

  // Função para validar senha
  const validPassword = (password) => {
    const temMaiuscula = /[A-Z]/.test(password);
    const temNumero = /[0-9]/.test(password);
    const temOito = password.length >= 8;
    const igual = password === conPasswordConfirm;

    return [temMaiuscula && temNumero && temOito && igual];
  };

  // Função para cadastro
  const newUser = async () => {
    try {
      if (!conEmail) return Alert.alert("Erro", "Campo email vazio");
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!regex.test(conEmail)) return Alert.alert("Erro", "Email inválido");

      if (!validPassword(conPassword))
        return Alert.alert(
          "Erro",
          "Senha inválida. Deve ter 8+ caracteres, número, letra maiúscula e coincidir com a confirmação"
        );

      await createUserWithEmailAndPassword(auth, conEmail, conPassword);
      Alert.alert("Sucesso", "Registrado com sucesso!");
      navigation.navigate("Home");
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        Alert.alert("Erro", "Email já cadastrado");
      } else {
        Alert.alert("Erro", error.message);
      }
      console.log("Erro ao cadastrar:", error);
    }
  };

  // Função para login
  const login = async () => {
    try {
      if (!conEmail) return Alert.alert("Erro", "Campo email vazio");

      await signInWithEmailAndPassword(auth, conEmail, conPassword);
      Alert.alert("Sucesso", "Login efetuado com sucesso!");
      navigation.navigate("Home");
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        Alert.alert("Erro", "Email não cadastrado");
      } else if (error.code === "auth/wrong-password") {
        Alert.alert("Erro", "Senha incorreta");
      } else {
        Alert.alert("Erro", error.message);
      }
      console.log("Erro ao logar:", error);
    }
  };

  const clearInputs = () => {
    setConEmail("");
    setConPassword("");
    setConPasswordConfirm("");
  };

  return {
    setConEmail,
    setConPassword,
    setConPasswordConfirm,
    conEmail,
    conPassword,
    conPasswordConfirm,
    newUser,
    login,
    clearInputs,
    validPassword,
  };
};

export default AuthUser;
