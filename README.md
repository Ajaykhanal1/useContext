`useContext` in React is used to **share data globally** across components without passing props manually (prop drilling).

---

# 🌍 What problem useContext solves

Without `useContext`:

```txt
App → Header → Navbar → Button
(you pass props through all levels)
```

With `useContext`:

```txt
App → Button (direct access)
```

---

# 🧠 Simple idea

You create:

1. **Context (data store)**
2. **Provider (gives data)**
3. **Consumer (uses data via useContext)**

---

# 🚀 Example: Theme Switch (Light/Dark)

## 1. Create Context

```tsx
// ThemeContext.tsx
import { createContext } from "react";

export const ThemeContext = createContext("light");
```

---

## 2. Wrap App with Provider

```tsx
// App.tsx
import { useState } from "react";
import { ThemeContext } from "./ThemeContext";
import Home from "./Home";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <ThemeContext.Provider value={theme}>
      <Home />
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </ThemeContext.Provider>
  );
}

export default App;
```

---

## 3. Use Context inside child component

```tsx
// Home.tsx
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
```

---

# 🔥 Key Points (Important for interviews)

* `createContext()` → creates context
* `<Provider value={...}>` → gives data
* `useContext(Context)` → reads data
* Avoids **prop drilling**
* Best for: theme, auth user, language, global settings

---

# ⚡ Real-world usage examples

* Login user data (AuthContext)
* Dark/light theme
* Language (i18n)
* Cart system (e-commerce)

---
