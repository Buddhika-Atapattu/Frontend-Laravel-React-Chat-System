import { useNavigate } from "react-router-dom";
import env from "../../common/env";
import echo from "../../services/echo";
import { useEffect, useState } from "react";

type ProfileMenuProps = {
  name: string;
  username: string;
  image?: string | null;
};

export default function ProfileMenu({
  name,
  username,
  image,
}: ProfileMenuProps) {
  const [online, setOnline] = useState<boolean>(false);

  useEffect(() => {
    const connector = echo.connector;

    connector.pusher.connection.bind("connected", () => {
      setOnline(true);
      console.log("WebSocket connected");
    });

    connector.pusher.connection.bind("disconnected", () => {
      setOnline(false);
      console.log("WebSocket disconnected");
    });

    connector.pusher.connection.bind("error", (error: unknown) => {
      setOnline(false);
      console.error("WebSocket error:", error);
    });

    return () => {
      connector.pusher.connection.unbind("connected");
      connector.pusher.connection.unbind("disconnected");
      connector.pusher.connection.unbind("error");
    };
  }, []);

  const navigate = useNavigate();

  const displayName = name.length > 30 ? `${name.slice(0, 30)}...` : name;
  const firstLetter =
    name.trim().charAt(0).toUpperCase() || username.charAt(0).toUpperCase();

  return (
    <div className="d-flex align-items-center justify-content-between w-100">
      <div className="d-flex align-items-center gap-2">
        {image ? (
          <img
            src={env.backend_storage + image}
            alt={name}
            className="rounded-circle border"
            style={{
              width: "44px",
              height: "44px",
              objectFit: "cover",
            }}
          />
        ) : (
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold"
            style={{
              width: "44px",
              height: "44px",
            }}
          >
            {firstLetter}
          </div>
        )}

        <div>
          <div className="fw-semibold" title={name}>
            {displayName}
          </div>

          <small className={online ? "text-success" : "text-danger"}>
            {online ? "Online" : "Offline"}
          </small>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-outline-secondary btn-sm"
        onClick={() => navigate("/main/settings")}
        aria-label="Open settings"
      >
        <i className="fa-solid fa-gear"></i>
      </button>
    </div>
  );
}
