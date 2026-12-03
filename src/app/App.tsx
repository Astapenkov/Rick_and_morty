import { FavoriteProvider } from "../features/favorite/model/context/FavoriteContext";
import { ROUTES_CONFIG } from "../shared/router/routes";
import "../shared/styles/normalize.css";
import "../shared/styles/variables.css";
import { Header } from "./layout/Header/Header";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <FavoriteProvider>
        <Header />
        <Routes>
          {ROUTES_CONFIG.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Routes>
      </FavoriteProvider>
    </BrowserRouter>
  );
}

export default App;
