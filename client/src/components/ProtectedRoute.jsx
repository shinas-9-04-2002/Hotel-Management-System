export default function ProtectedRoute({ element, role }) {
  const user = JSON.parse(localStorage.getItem("user"));
  const roleOnly = localStorage.getItem("role");

  if (!user && !roleOnly) return <Navigate to="/login" />;
  const userRole = user?.role || roleOnly;

  if (role && userRole !== role) return <Navigate to="/login" />;
  return element;
}
