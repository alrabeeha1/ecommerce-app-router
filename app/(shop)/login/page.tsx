
import type { Metadata } from "next";
import LoginForm from "../../../components/LoginForm";

export const metadata: Metadata = {
  title: "Login",
  description: "Login to your MyShop account.",
};

export default function LoginPage() {
  return <LoginForm />;
}
