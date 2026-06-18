import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Models from "./pages/Models";
import ModelProfile from "./pages/ModelProfile";
import BecomeModel from "./pages/BecomeModel";
import HireTalent from "./pages/HireTalent";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import About from "./pages/About";

function ProtectedAdmin({ children }) {
  const isLoggedIn =
    localStorage.getItem("adminLoggedIn");

  return isLoggedIn ? (
    children
  ) : (
    <Navigate to="/admin-login" />
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/models"
          element={<Models />}
        />

        <Route
          path="/model/:id"
          element={<ModelProfile />}
        />

        <Route
          path="/become-model"
          element={<BecomeModel />}
        />

        <Route
          path="/hire-talent"
          element={<HireTalent />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin"
          element={
            <ProtectedAdmin>
              <Admin />
            </ProtectedAdmin>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;