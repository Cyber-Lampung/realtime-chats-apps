import { checkIsLogin } from "../Hooks/authHooks";
import "../index.css";

export default function CardKontak({ onClick }) {
  const user = {
    data: {
      usernameLogin: "admin",
    },
  };

  return (
    <div className="containerBoxKontak" onClick={onClick}>
      <div className="inBoxkontak">
        <div>
          {/* image profile */}
          <img className="imageProfile" />
        </div>
        <div className="boxText">
          {/* name */}
          <span className="username">{user.data.usernameLogin}</span>
          <span className="last-chat">last chat: online</span>
        </div>
      </div>
    </div>
  );
}
