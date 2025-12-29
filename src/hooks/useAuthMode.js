import { useState } from "react";
import AuthUser from "./useAuthUser";
import Login from "../pages/login";

export function useAuthMode() {
  const [page, setPage] = useState("Login");
  const [button, setButton] = useState("Login");
  const [singup, setSingup] = useState(
    "Não tem login ainda ? clique aqui para se cadastrar"
  );


  const [email, showemail] = useState(true);
  const [password, showpassword] = useState(true);
  const [passwordCofirm, showPasswordCofirm] = useState(false);

  const [resetPassword, showResetPassword] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [validComponentPassword, setValidComponentPassword] = useState(false);

  const [margin, setMargin] = useState("15%");

  function modePage(data) {
    switch (data) {
      case "Login":
        setPage(data);
        setButton("Login");
        setSingup("Não tem login ainda ? clique aqui para se cadastrar");
        showemail(true);
        showpassword(true);
        showPasswordCofirm(false);
        showResetPassword(true);
        setValidComponentPassword(false);

        break;

      case "Singup":
        setPage(data);
        setButton("Singup");
        setSingup("Já tenho cadastro");
        showemail(true);
        showpassword(true);
        showPasswordCofirm(true);
        showResetPassword(false);
        setValidComponentPassword(true);
        break;

      case "Reset":
        setButton("Reset");
        setPage("Reset Password");
        setSingup("Não tem login ainda ? clique aqui para se cadastrar");
        showemail(true);
        showpassword(false);
        showPasswordCofirm(false);
        showResetPassword(false);
        setValidComponentPassword(false);
        break;
    }
  }
  return {
    page,
    button,
    singup,
    email,
    password,
    passwordCofirm,
    resetPassword,
    showPassword,
    setShowPassword,
    modePage,
    margin,
    setMargin,
    validComponentPassword,
    setValidComponentPassword,
  };
}
