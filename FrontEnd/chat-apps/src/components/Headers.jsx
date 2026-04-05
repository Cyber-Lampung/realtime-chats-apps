import "../index.css";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import * as A from "react-bootstrap-icons";

export default function Headers() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem("user_id");
    localStorage.removeItem("target");

    // Call logout from context
    logout();

    // Navigate to login
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="title-header">
        <h1 className="header-judul">RealTime Chat</h1>
      </div>
      <div className="container-humberger-menu">
        <button
          onClick={handleLogout}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "20px",
            color: "inherit",
            padding: "5px",
          }}
          title="Logout"
        >
          <A.BoxArrowRight />
        </button>
      </div>
    </header>
  );
}
