import axios from "axios";
import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type AlertType = "error" | "info" | "success" | "warning";

export default function Signup() {
  const navigate = useNavigate();
  // form fields data collection
  const [name, setName] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [cpassword, setCpassword] = useState<string>("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");

  // Alert settings
  const [alertText, setAlertText] = useState<string>("");
  const [alertType, setAlertType] = useState<AlertType>("info");
  const [showAlert, setShowAlert] = useState<boolean>(false);

  // Show password
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);

  const showNotification = (message: string, type: AlertType) => {
    setAlertText(message);
    setAlertType(type);
    setShowAlert(true);

    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Form submitting and navigate to login


  const onSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();

    try {
      const textMatch = /^[a-zA-Z\s]{3,50}$/;
      const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const strongPasswordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

      if (!textMatch.test(name)) {
        throw new Error("Name must contain only letters and spaces.");
      }

      if (!usernameRegex.test(username)) {
        throw new Error(
          "Username must contain letters, digits, or underscore only.",
        );
      }

      if (!emailRegex.test(email)) {
        throw new Error("Email is invalid.");
      }

      if (!strongPasswordRegex.test(password)) {
        throw new Error(
          "Password must contain uppercase, lowercase, digit, special character, and minimum 8 characters.",
        );
      }

      if (password !== cpassword) {
        throw new Error("Password and confirm password do not match.");
      }

      console.log("Submitting....");
      // set form data
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("username", username.trim());
      formData.append("email", email.trim());
      formData.append("password", password.trim());
      formData.append("confirmPassword", cpassword.trim());
      if (image) {
        formData.append("image", image, image.name);
      }

      // submit data to backend

      const response = await axios.post(
        "http://127.0.0.1:8000/api/signup",
        formData,
      );

      const data = response.data;

      showNotification(data.message, "info");

      setTimeout(()=>{
        navigate('/login');
      }, 1000)
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      console.error("[Error: ]", message);
      showNotification(message, "error");
    }
  };

  // File opener
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const fileOpner = (): void => {
    fileInputRef.current?.click();
  };

  return (
    <main className="container min-vh-100 d-flex justify-content-center align-items-center py-4">
      <div
        style={{
          ...styles.alert,
          ...styles[alertType],
          top: showAlert ? "20px" : "-100px",
          opacity: showAlert ? 1 : 0,
        }}
      >
        {alertText}
      </div>
      <section
        className="card shadow-lg border-0 p-4"
        style={{ maxWidth: "520px", width: "100%" }}
      >
        <p className="text-primary fw-bold text-uppercase mb-2">
          Create Account
        </p>

        <h1 className="display-6 fw-bold mb-4">Sign Up</h1>

        <form
          style={styles.form}
          encType="multipart/form-data"
          onSubmit={onSubmit}
        >
          <div className="text-center mb-4 d-flex flex-column align-items-center">
            <button
              type="button"
              className="bg-body border-0 rounded-5 p-0 mb-3"
              onClick={fileOpner}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="rounded-circle border border-3 border-primary"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <div
                  className="rounded-circle border border-2 border-secondary-subtle d-flex justify-content-center align-items-center"
                  style={{
                    width: "120px",
                    height: "120px",
                  }}
                >
                  Photo
                </div>
              )}
            </button>

            <label className="btn btn-primary">
              Choose Image
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleImageChange}
              />
            </label>

            {image && (
              <div className="small text-secondary mt-2">{image.name}</div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Username</label>
            <input
              name="username"
              type="text"
              placeholder="Choose a username"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Email</label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <div style={styles.passwordContainer}>
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.passwordInput}
              />

              <button
                type="button"
                style={styles.eyeButton}
                onClick={() => setShowPassword(!showPassword)}
              >
                <i
                  className={
                    showPassword ? "fa-solid fa-eye-slash" : "fa-solid fa-eye"
                  }
                ></i>
              </button>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Confirm Password</label>
            <div style={styles.passwordContainer}>
              <input
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                autoComplete="new-password"
                value={cpassword}
                onChange={(e) => setCpassword(e.target.value)}
                required
                style={styles.passwordInput}
              />

              <button
                type="button"
                style={styles.eyeButton}
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <i
                  className={
                    showConfirmPassword
                      ? "fa-solid fa-eye-slash"
                      : "fa-solid fa-eye"
                  }
                ></i>
              </button>
            </div>
          </div>

          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    padding: "24px",
    background: "#f4f7fb",
    color: "#172033",
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  },
  panel: {
    width: "min(100%, 520px)",
    padding: "42px",
    borderRadius: "8px",
    background: "#ffffff",
    border: "1px solid #dbe3ef",
    boxShadow: "0 24px 70px rgba(23, 32, 51, 0.12)",
  },
  kicker: {
    margin: "0 0 10px",
    color: "#2563eb",
    fontSize: "14px",
    fontWeight: 700,
    textTransform: "uppercase" as const,
    letterSpacing: "0",
  },
  title: {
    margin: "0 0 28px",
    fontSize: "36px",
    lineHeight: 1.1,
    letterSpacing: "0",
  },
  form: {
    display: "grid",
    gap: "18px",
  },
  field: {
    display: "grid",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: 700,
    color: "#28364d",
  },
  input: {
    width: "100%",
    minHeight: "48px",
    boxSizing: "border-box" as const,
    border: "1px solid #b8c4d6",
    borderRadius: "8px",
    padding: "0 14px",
    color: "#172033",
    fontSize: "16px",
    outlineColor: "#2563eb",
    background: "#ffffff",
  },
  button: {
    minHeight: "50px",
    marginTop: "6px",
    border: "0",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontSize: "16px",
    fontWeight: 700,
    cursor: "pointer",
  },
  footerText: {
    margin: "22px 0 0",
    textAlign: "center" as const,
    color: "#5d6b82",
    fontSize: "15px",
  },
  link: {
    color: "#2563eb",
    fontWeight: 700,
    textDecoration: "none",
  },
  imageContainer: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: "12px",
    marginBottom: "10px",
  },

  imageWrapper: {
    width: "120px",
    height: "120px",
  },

  previewImage: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover" as const,
    border: "3px solid #2563eb",
  },

  placeholder: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    border: "2px dashed #b8c4d6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8fafc",
    color: "#64748b",
    fontWeight: 600,
  },

  uploadButton: {
    background: "#2563eb",
    color: "#fff",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "14px",
  },

  fileName: {
    color: "#64748b",
    fontSize: "13px",
    textAlign: "center" as const,
  },

  alert: {
    position: "fixed" as const,
    left: "50%",
    transform: "translateX(-50%)",
    minWidth: "320px",
    maxWidth: "90%",
    padding: "14px 20px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: 700,
    textAlign: "center" as const,
    zIndex: 9999,
    transition: "top 0.45s ease, opacity 0.45s ease",
    boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
  },

  error: {
    background: "#dc2626",
    color: "#ffffff",
  },

  info: {
    background: "#bfdbfe",
    color: "#1e3a8a",
  },

  success: {
    background: "#16a34a",
    color: "#ffffff",
  },

  warning: {
    background: "#facc15",
    color: "#422006",
  },
  passwordContainer: {
    position: "relative" as const,
    width: "100%",
  },

  passwordInput: {
    width: "100%",
    minHeight: "48px",
    boxSizing: "border-box" as const,
    border: "1px solid #b8c4d6",
    borderRadius: "8px",
    padding: "0 50px 0 14px",
    color: "#172033",
    fontSize: "16px",
    outlineColor: "#2563eb",
    background: "#ffffff",
  },

  eyeButton: {
    position: "absolute" as const,
    right: "12px",
    top: "50%",
    transform: "translateY(-50%)",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "18px",
    color: "#64748b",
  },
};
