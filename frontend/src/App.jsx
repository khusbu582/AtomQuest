import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Login />;
  }

  if (role === "employee") {
    return <EmployeeDashboard />;
  }

  if (role === "manager") {
    return <ManagerDashboard />;
  }

  if (role === "admin") {
    return <AdminDashboard />;
  }
}

export default App;