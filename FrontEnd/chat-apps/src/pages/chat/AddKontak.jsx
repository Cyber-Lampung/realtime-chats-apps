import "../../assets/css/chat.css";
import * as A from "react-bootstrap-icons";
import Input from "../../components/Input";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function AddKontak() {
  const [username, setUsername] = useState("");
  const [numberPhone, setNumPhone] = useState("");
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handelAddKontak = async (e) => {
    e.preventDefault();

    const bodyData = {
      username: username,
      numberPhone: numberPhone,
    };

    const insertData = await fetch("http://localhost:3000/api/v1/add-kontak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(bodyData),
    });

    const response = await insertData.json();

    console.log(response);

    if (response.success) {
      setLoading(false);
    } else {
      setError(response.message);
    }

    alert(error);
  };

  return (
    <div className="container-kontak">
      <header className="header-kontak">
        <div className="header-left">
          <Link to={"/"}>
            <A.ArrowLeft className="icon-back" />
          </Link>
          <h1 className="title-kontak">Add kontak</h1>
        </div>
        <div className="header-right">
          <A.ThreeDotsVertical className="icon-header-right" />
        </div>
      </header>
      <form onSubmit={handelAddKontak} className="form-kontak">
        <div className="input-username-box">
          <span className="text-username">masukan username</span>
          <Input
            className={"input-username"}
            placeholder={"add username"}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input-username-box">
          <span className="text-username">masukan identity number</span>
          <Input
            className={"input-identity"}
            placeholder={"add number"}
            onChange={(e) => setNumPhone(e.target.value)}
          />
        </div>

        <div className="box-btn">
          <button type="submit">Save Kontak</button>
        </div>
      </form>
    </div>
  );
}
