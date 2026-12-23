import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./app/AuthContext";
import "./App.css";

function App() {
  return <AuthProvider><AppRoutes /></AuthProvider>;
}

export default App;
