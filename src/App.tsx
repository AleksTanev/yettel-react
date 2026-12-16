import { createContext, useState } from "react";
import "./App.css";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";

export const ThemeContext = createContext<string | null>(null);
export const Theme = {
    light: "light",
    dark: "dark",
} as const;
export type Theme = (typeof Theme)[keyof typeof Theme];

function App() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [theme, setTheme] = useState<Theme>(Theme.light);

    return (
        <ThemeContext value={theme}>
            <div className="main-wrapper">
                <Navbar toggleTheme={setTheme} />
                {!loggedIn && <Login setUserLoggedIn={setLoggedIn} />}
            </div>
        </ThemeContext>
    );
}

export default App;
