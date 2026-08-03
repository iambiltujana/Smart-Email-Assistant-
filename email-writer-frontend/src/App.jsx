import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { useMemo, useState } from "react";

import { getTheme } from "./theme";

import Home from "./pages/Home";
import ReplyGenerator from "./pages/ReplyGenerator";
import EmailGenerator from "./pages/EmailGenerator";
import History from "./pages/History";

function App() {

  const [mode, setMode] = useState("light");

  const theme = useMemo(() => getTheme(mode), [mode]);

  const toggleTheme = () => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={
              <Home
                mode={mode}
                toggleTheme={toggleTheme}
              />
            }
          />

          <Route
            path="/reply"
            element={
              <ReplyGenerator
                mode={mode}
                toggleTheme={toggleTheme}
              />
            }
          />

          <Route
            path="/generator"
            element={
              <EmailGenerator
                mode={mode}
                toggleTheme={toggleTheme}
              />
            }
          />

          <Route
            path="/history"
            element={
              <History
                mode={mode}
                toggleTheme={toggleTheme}
              />
            }
          />

        </Routes>

      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;