import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <main className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
      <div
        className="card shadow border-0 text-center"
        style={{ maxWidth: "520px", width: "100%" }}
      >
        <div className="card-body p-4 p-md-5">
          <p className="text-primary text-uppercase fw-bold small mb-3">
            Welcome
          </p>

          <h1 className="display-4 fw-bold">
            Start your account journey
          </h1>

          <p className="text-muted fs-5 mt-3 mx-auto" style={{ maxWidth: "380px" }}>
            Create a new account or sign in to continue where you left off.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap mt-4">
            <Link
              to="/signup"
              className="btn btn-primary btn-lg px-4"
            >
              Sign Up
            </Link>

            <Link
              to="/login"
              className="btn btn-outline-secondary btn-lg px-4"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}