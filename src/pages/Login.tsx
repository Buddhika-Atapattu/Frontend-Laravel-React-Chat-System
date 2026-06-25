import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type AlertType = "success" | "error" | "info" | "warning";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const [alertText, setAlertText] = useState<string>("");
  const [alertType, setAlertType] = useState<AlertType>("info");
  const [showAlert, setShowAlert] = useState<boolean>(false);

  const [showPassword, setShowPassword] = useState<boolean>(false);

  const showNotification = (message: string, type: AlertType): void => {
    setAlertText(message);
    setAlertType(type);
    setShowAlert(true);

    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    try {
      e.preventDefault();

      const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
      const strongPasswordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

      if (!username.trim()) {
        showNotification("Username is required", "error");
        return;
      }

      if (!usernameRegex.test(username.trim())) {
        showNotification("Invalid username", "error");
        return;
      }

      if (!strongPasswordRegex.test(password.trim())) {
        showNotification("Invalid password", "error");
        return;
      }

      const formData = new FormData();
      formData.append("username", username.trim());
      formData.append("password", password.trim());

      console.log('Loading....')

      const response = await axios.post(
        "http://127.0.0.1:8000/api/login",
        formData,
      );

      // console.log(response);

      const data = response.data;

      const token = data.token;

      localStorage.setItem("token", token);

      localStorage.setItem('user', JSON.stringify(data.user));

      showNotification(data.message, "success");

      setTimeout(() => {
        navigate("/main");
      }, 1000);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Status:", error.response?.status);
        console.error("Data:", error.response?.data);

        const backendMessage =
          (error.response?.data as { message?: string })?.message ??
          "Login failed";

        showNotification(backendMessage, "error");
      } else {
        console.error(error);
        showNotification("Unexpected error", "error");
      }
    }
  };

  return (
    <main className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
      {showAlert && (
        <div
          className={`alert alert-${getBootstrapAlertType(alertType)} position-fixed top-0 start-50 translate-middle-x mt-3 shadow`}
          style={{ zIndex: 9999, minWidth: "320px" }}
        >
          {alertText}
        </div>
      )}

      <div
        className="card shadow border-0"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <div className="card-body p-4 p-md-5">
          <p className="text-primary text-uppercase fw-bold small mb-2">
            Welcome Back
          </p>

          <h1 className="display-6 fw-bold mb-4">Login</h1>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label fw-semibold">
                Username
              </label>

              <input
                id="username"
                name="username"
                type="text"
                className="form-control form-control-lg"
                placeholder="Enter your username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label fw-semibold">
                Password
              </label>

              <div className="input-group input-group-lg">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <i
                    className={
                      showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"
                    }
                  ></i>
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg w-100">
              Login
            </button>
          </form>

          <div className="text-center mt-4">
            <span className="text-muted">Don't have an account?</span>{" "}
            <Link to="/signup" className="text-decoration-none fw-semibold">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

function getBootstrapAlertType(type: AlertType): string {
  switch (type) {
    case "success":
      return "success";
    case "error":
      return "danger";
    case "warning":
      return "warning";
    case "info":
    default:
      return "info";
  }
}
