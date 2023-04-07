import React, { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";
import "../styles/Navbar.css";
import { IonIcon } from "@ionic/react";
import { moonOutline, sunnyOutline } from "ionicons/icons";

function Navbar() {
  const { isDarkMode, changeTheme } = useContext(ThemeContext);

  return (
    <header>
      <div>
        <strong>Where in the world?</strong>
      </div>
      <div onClick={changeTheme} className="btn">
        {isDarkMode ? (
          <>
            <IonIcon icon={sunnyOutline} />
            <span>Light Mode</span>
          </>
        ) : (
          <>
            <IonIcon icon={moonOutline} />
            <span>Dark Mode</span>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
