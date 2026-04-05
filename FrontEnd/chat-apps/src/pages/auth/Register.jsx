import "../../assets/css/auth.css";
import * as A from "react-bootstrap-icons";
import Input from "../../components/Input";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { handlingRegisterService } from "../../service/auth/authentication.service";
import { AuthContext } from "../../context/AuthContext";

export default function Register() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { isAuthenticated, login } = useContext(AuthContext);

  // Check if user is already logged in
  const handelRegister = async (e) => {
    try {
      e.preventDefault();
      setIsLoading(true);

      const data = await handlingRegisterService(email, username, password);

      if (data.success) {
        // Fetch user data from backend
        const userCheckResponse = await fetch(
          `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/check`,
          {
            method: "POST",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );
        const userData = await userCheckResponse.json();

        if (userData.success) {
          // Store user data in localStorage
          localStorage.setItem(
            "user_id",
            JSON.stringify({
              data: {
                userId: userData.data?.getUser?.[0]?.user_id || "unknown",
                usernameLogin:
                  userData.data?.getUser?.[0]?.username || username,
                email: userData.data?.getUser?.[0]?.email || email,
              },
            }),
          );
        }

        login();
        navigate("/");
      } else {
        alert("terjadi kesalahan");
      }

      console.log(data);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container-form">
      <form onSubmit={handelRegister}>
        {/* icon */}
        <div className="box-icon">
          <A.Whatsapp />
        </div>

        <div className="box-title">
          <h1 className="title">Register ChatTest</h1>
        </div>

        {/* box form */}

        <div className="box-input-form">
          <div className="list-input">
            <Input
              placeholder={"masukan email kamu"}
              type={"email"}
              className={"input-email"}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              placeholder={"masukan username kamu"}
              type={"text"}
              className={"input-username"}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Input
              placeholder={"masukan password kamu"}
              type={"text"}
              className={"input-email"}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        {/* button submit */}
        <div className="box-button">
          <button className="btn" type="submit">
            Register
          </button>
        </div>

        <div className="box-akun">
          <span>sudah punya</span>
          <Link className="link" to={"/login"}>
            akun ?
          </Link>
        </div>
      </form>
    </div>
  );
}
