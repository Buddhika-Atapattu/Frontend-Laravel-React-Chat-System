import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import echo from "../../services/echo";

export default function Logout() {
  const navigate = useNavigate();

  const logout = async (): Promise<void> => {
    try {

      await api.post("/logout");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      echo.disconnect();
      localStorage.removeItem("token");
      localStorage.removeItem('user');


      navigate("/login", {
        replace: true,
      });
    }
  };

  return (
    <button
      type="button"
      className="btn btn-outline-danger"
      onClick={logout}
    >
      <i className="fa-solid fa-right-from-bracket me-2"></i>
      Logout
    </button>
  );
}