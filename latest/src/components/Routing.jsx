import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import Home from "./Home";
import ChatPage from "./ChatPage";
import Status from "./Status";
import ViewStatus from "./ViewStatus";
import Groups from "./Groups";
import Calls from "./Calls";

function Routing() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/status" element={<Status/>} />
        <Route path="/view" element={<ViewStatus/>} />
        <Route path="/groups" element={<Groups/>} />
        <Route path="/Calls" element={<Calls/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default Routing;
