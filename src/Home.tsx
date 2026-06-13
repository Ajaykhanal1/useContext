import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Home() {
  const theme = useContext(ThemeContext);

  return (
    <div
      style={{
        background: theme === "light" ? "#fff" : "#000",
        color: theme === "light" ? "#000" : "#fff",
        height: "100vh",
      }}
    >
      <h1>Current Theme: {theme}</h1>
    </div>
  );
}

export default Home;