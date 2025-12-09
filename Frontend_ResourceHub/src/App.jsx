import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Register from "./components/registerPage";
import Login from "./components/loginPage";
import { Routes, Route } from "react-router-dom";
import Admin from "./components/admin";
import PaperList from "./components/paperList";
import PrivateRoute from "./routes/PrivateRoute";
import AdminRoute from "./routes/AdminRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/paperList"
        element={
          <PrivateRoute>
            <PaperList />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <Admin />
          </AdminRoute>
        }
      />
    </Routes>
  );
}

export default App;
