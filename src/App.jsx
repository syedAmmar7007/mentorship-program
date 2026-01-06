import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container } from "react-bootstrap";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./store/loginContext";
import SignUp from "./component/sign-up";
import Login from "./component/login";
import UsrProfile from "./component/user-profile";
import Dashboard from "./component/dashboard";
import ProtectedRoute from "./component/protected-routers";

function App() {
  return (
    <AuthProvider>
      <Container
        className="d-flex align-items-center justify-content-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="w-100" style={{ maxWidth: "400px" }}>
          <Routes>
            <Route path="/" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/user-profile"
              element={
                <ProtectedRoute>
                  <UsrProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Container>
    </AuthProvider>
  );
}

export default App;
