import "../../assets/css/auth.css";
import * as A from "react-bootstrap-icons";
import Input from "../../components/Input";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useState, useContext } from "react";
import { handlingLoginService } from "../../service/auth/authentication.service";
import { AuthContext } from "../../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, login } = useContext(AuthContext);

  const handelLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data = await handlingLoginService(email, password);

      console.log(data);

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
                usernameLogin: userData.data?.getUser?.[0]?.username || "user",
                email: userData.data?.getUser?.[0]?.email || email,
              },
            }),
          );
        }

        login();
        navigate("/");
      } else {
        alert("Login gagal! Periksa email dan password Anda.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Terjadi kesalahan saat login.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container-form">
      <form onSubmit={handelLogin}>
        {/* icon */}
        <div className="box-icon">
          <A.Whatsapp />
        </div>

        <div className="box-title">
          <h1 className="title">Login ChatTest</h1>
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
            {/* <Input
              placeholder={"masukan username kamu"}
              type={"email"}
              className={"input-username"}
            /> */}
            <Input
              placeholder={"masukan password kamu"}
              type={"text"}
              className={"input-username"}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        {/* button submit */}
        <div className="box-button">
          <button className="btn" type="submit">
            Login
          </button>
        </div>

        <div className="box-akun">
          <span>belum punya</span>
          <Link className="link" to={"/register"}>
            akun ?
          </Link>
        </div>
      </form>
    </div>
  );
}
