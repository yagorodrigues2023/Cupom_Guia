import {
  View,
  TouchableWithoutFeedback,
  Keyboard,
  TouchableOpacity,
  Image,
  TextInput,
  Text,
} from "react-native";
import { useEffect } from "react";
import { styles } from "./styles";
import { useAuthMode } from "../../hooks/useAuthMode";
import * as Animatable from "react-native-animatable";
import { Ionicons } from "@expo/vector-icons";
import AuthUser from "../../hooks/useAuthUser";
import Login from "../../pages/login";

export function FormAuth() {
  const {
    erroEmail,
    setErroEmail,
    newUser,
    setConEmail,
    conEmail,
    setConPassword,
    conPassword,
    conPasswordCofirm,
    setConPasswordCofirm,
    validPassword,
    emailJaCadastrado,
    setEmailJaCadastrado,
    clearInputs,
    login,
    erroEmailText,
    seterroEmailText,
  } = AuthUser();
  const [temMaiuscula, temNumero, temOito, igual] = validPassword(conPassword);
  const {
    page,
    button,
    singup,
    email,
    password,
    passwordCofirm,
    resetPassword,
    showPassword,
    setShowPassword,
    validComponentPassword,
    setValidComponentPassword,
    margin,
    setMargin,
    modePage,
  } = useAuthMode();
  useEffect(() => {
    if (emailJaCadastrado) {
      modePage("Login");
      clearInputs();
    }
  }, [emailJaCadastrado]);
  return (
    <View style={styles.all}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => Keyboard.dismiss()}
        style={styles.container}
      >
        <View style={styles.hander}>
          <Text style={styles.title}> Cupom Guia</Text>
          <View style={styles.line}></View>

          <Animatable.Image
            animation="flipInY"
            source={require("../../assets/login.png")}
            style={{
              marginTop: margin,
              marginBottom: margin,
              width: 250,
              height: 250,
            }}
          />
        </View>
        <View style={styles.titleLogin}>
          <Text style={styles.textLogin}>{page}</Text>
        </View>

        {email && (
          <View style={{ width: "100%", alignItems: "center" }}>
            <TextInput
              style={[
                styles.inputs,
                erroEmail && { borderColor: "red", borderWidth: 2 },
              ]}
              value={conEmail}
              onChangeText={setConEmail}
              placeholderTextColor="#C6C4C2"
              placeholder={!erroEmail ? "Insert email" : "Error email"}
              onFocus={() => setErroEmail(false)}
              keyboardType="email-address"
              autoComplete="email"
            />
            {erroEmail && (
              <Text
                style={{
                  width: "90%",
                  textAlign: "left",
                  fontSize: 17,
                  color: "#e90101ff",
                }}
              >
                {erroEmailText}
              </Text>
            )}
          </View>
        )}

        {password && (
          <View style={{ width: "90%", position: "relative" }}>
            <TextInput
              style={[styles.inputs, { width: "100%" }]}
              placeholderTextColor="#C6C4C2"
              placeholder="Password"
              secureTextEntry={showPassword}
              onFocus={() => setMargin("2%")}
              onBlur={() => setMargin("15%")}
              onChangeText={setConPassword}
              value={conPassword}
            />
            <TouchableOpacity
              style={{ position: "absolute", right: 15, top: "38%" }}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={!showPassword ? "eye" : "eye-off"}
                size={24}
                color="#C6C4C2"
              />
            </TouchableOpacity>
          </View>
        )}

        {passwordCofirm && (
          <View style={{ width: "90%", position: "relative" }}>
            <TextInput
              style={[styles.inputs, { width: "100%" }]}
              placeholderTextColor="#C6C4C2"
              placeholder="Confirm Password"
              secureTextEntry={showPassword}
              onFocus={() => setMargin("2%")}
              onBlur={() => setMargin("15%")}
              onChangeText={setConPasswordCofirm}
              value={conPasswordCofirm}
            />
            <TouchableOpacity
              style={{ position: "absolute", right: 15, top: "38%" }}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={!showPassword ? "eye" : "eye-off"}
                size={24}
                color="#C6C4C2"
              />
            </TouchableOpacity>
          </View>
        )}

        {resetPassword && (
          <View style={{ flexDirection: "row-reverse", width: "90%" }}>
            <TouchableOpacity
              onPress={() => {
                modePage("Reset");
                clearInputs();
              }}
            >
              <Text style={{ fontSize: 17, color: "#C6C4C2" }}>
                Reset Password
              </Text>
            </TouchableOpacity>
          </View>
        )}
        {validComponentPassword && (
          <View style={{ alignItems: "flex-start", width: "90%" }}>
            {!temMaiuscula && (
              <Text style={{ fontSize: 17, color: "#e90101ff" }}>
                Pelo meno uma letra maiuscula.
              </Text>
            )}
            {!temNumero && (
              <Text style={{ fontSize: 17, color: "#e90101ff" }}>
                Pelo meno um numero.{temNumero}
              </Text>
            )}
            {!temOito && (
              <Text style={{ fontSize: 17, color: "#e90101ff" }}>
                No minimo 8 cadastrar.
              </Text>
            )}
            {!igual && (
              <Text style={{ fontSize: 17, color: "#e90101ff" }}>
                As senhas sao doferentes
              </Text>
            )}
          </View>
        )}

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            switch (button) {
              case "Login":
                login();
                return;
              case "Singup":
                newUser();
                return;
              case "Reset":
            }
          }}
        >
          <Text style={styles.buttonLabel}>{button}</Text>
        </TouchableOpacity>
        <View
          style={{ margin: 10, flexDirection: "row", alignItems: "center" }}
        >
          <Text style={{ fontSize: 25, color: "#C6C4C2" }}> ou </Text>
        </View>
        <TouchableOpacity style={[styles.button, styles.google]}>
          <Image
            source={require("../../assets/logoGoogle.png")}
            style={{ width: 30, height: 30, marginRight: 20 }}
          />
          <Text style={styles.testGoogle}>Entrar com o Google</Text>
        </TouchableOpacity>
      </TouchableOpacity>
      <View style={styles.line}></View>
      <TouchableOpacity
        activeOpacity={1}
        style={styles.touchCadastro}
        onPress={() => {
          if (button === "Singup") {
            clearInputs();
            modePage("Login");
          } else {
            clearInputs();
            modePage("Singup");
          }
        }}
      >
        <Text style={{ fontSize: 17, textAlign: "right", color: "#C6C4C2" }}>
          {singup}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
