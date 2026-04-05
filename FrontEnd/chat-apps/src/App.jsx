import { useEffect, useState } from "react";
import Headers from "./components/Headers";
import SearchKontak from "./components/SearchKontak";
import { data, Link, Navigate } from "react-router-dom";
import "../src/assets/css/chat.css";
import * as A from "react-bootstrap-icons";

function App() {
  // const handelChat = () => {
  //   window.location = "/chat";
  // };w

  const [kontak, setKontak] = useState([]);

  const getKontakList = async () => {
    const fetchingKontak = await fetch("http://localhost:3000/api/v1/kontak", {
      method: "GET",
      credentials: "include",
    });

    const data = await fetchingKontak.json();

    setKontak(data.response.data[0]);

    // console.log();
  };

  useEffect(() => {
    getKontakList();
  }, []);

  console.log(kontak);

  return (
    <>
      <div>
        <Headers />
      </div>
      www
      <div>
        <SearchKontak placeholder={"masukan nama yang ingin dicari"} />
      </div>
      {/* box content kontak */}
      <div className="box-kontak">
        {kontak.length >= 1 ? (
          <Link to={"/chat"}>
            <div>
              {kontak.map((value) => {
                console.log(value.data.data);
              })}
            </div>
          </Link>
        ) : (
          <div className="not-found-kontak">
            <div>
              <A.Clock className="icon-not-found" />
            </div>
            <span>kontak not found</span>
          </div>
        )}

        <Link to={"/add"}>
          <div className="icon-add-person">
            <A.PersonAdd />
          </div>
        </Link>
      </div>
    </>
  );
}

export default App;
