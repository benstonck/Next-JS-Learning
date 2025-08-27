
import { isAuthenticated } from "@/lib/auth";
import Login from "./login/page";
import HomePage from "./home/page";

export default function Home() {
  return isAuthenticated() ? <HomePage /> : <Login />;
}
