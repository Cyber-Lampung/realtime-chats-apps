import { Routes, Route } from "react-router-dom";
import App from "./App";
// import ChatPages from "./pages/chat/ChatPages";
import IsLogin from "./middlewares/isLogin";
import LoginApps from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import AddKontak from "./pages/chat/AddKontak";

export default function RouterApps() {
  return (
    <Routes>
      {/* public Routes */}
      <Route element={<LoginApps />} path="/login" />
      <Route element={<Register />} path="/register" />

      {/* private route */}
      <Route element={<IsLogin />}>
        <Route element={<App />} path="/" />
        <Route element={<AddKontak />} path="/add" />
        {/* <Route element={<ChatPages />} path="/chat" /> */}
      </Route>
    </Routes>
  );
}
