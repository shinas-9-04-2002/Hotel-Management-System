import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import WaiterDashboard from "./pages/WaiterDashboard";
import BillingDashboard from "./pages/BillingDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/waiter"
          element={<ProtectedRoute element={<WaiterDashboard />} role="waiter" />}
        />
        <Route
          path="/billing"
          element={<ProtectedRoute element={<BillingDashboard />} role="billing" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
