
import styles from "./Navbar.module.css"
import logo from "../assets/react.svg";
import darkThemeLogo from "../assets/hero.png";
import lightThemeLogo from "../assets/vite.svg";
import React, { useContext } from "react";
import { Theme, ThemeContext } from "@/App";


interface NavbarProps extends React.PropsWithChildren {
  toggleTheme: (value: Theme) => void;
}

const Navbar = ({toggleTheme}: NavbarProps) => {

  const theme = useContext(ThemeContext);
  return(
    <div className={styles.navbar}>
      <img src={logo}/>
      <button className={styles.themeToggleButton} onClick={() => toggleTheme(theme === Theme.light ? Theme.dark : Theme.light)}>
        <img src={theme === "light" ? lightThemeLogo : darkThemeLogo} />
      </button>
    </div>
    )
}

export default Navbar;