import useTheme from "../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        width: "60px",
        height: "32px",
        borderRadius: "999px",
        border: "none",
        cursor: "pointer",
        background:
          theme === "dark"
            ? "#1f2937"
            : "#dbeafe",
        transition: "all 0.3s ease",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          width: "26px",
          height: "26px",
          borderRadius: "50%",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform:
            theme === "dark"
              ? "translateX(28px)"
              : "translateX(0)",
          transition: "all 0.3s ease",
          boxShadow:
            "0 2px 6px rgba(0,0,0,0.2)",
        }}
      >
        {theme === "dark" ? "🌙" : "☀️"}
      </div>
    </button>
  );
}