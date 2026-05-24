import { AuthProvider } from "./context/AuthContext";
import { SavedEventsProvider } from "./context/SavedEventsContext";
import { ThemeProvider } from "./context/ThemeContext";
import AppNavigator from "./navigation/AppNavigator";

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SavedEventsProvider>
          <AppNavigator />
        </SavedEventsProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}