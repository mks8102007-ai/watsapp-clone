import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Home from "./components/Home";
import ChatPage from "./components/ChatPage";
import Status from "./components/Status";
import ViewStatus from "./components/ViewStatus";
import Groups from "./components/Groups";
import Communities from "./components/Communities";
import Calls from "./components/Calls";

function App() {
  return (
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/chat/:id" element={<ChatPage />} />
        <Route path="/status" element={<Status />} />
        <Route path="/view-status/:id" element={<ViewStatus />} />

        {/* FIXED → now matches your Home.jsx link */}
        <Route path="/groups" element={<Groups />} />
        <Route path="/Communities"element={<Communities/>} />
        <Route path="/calls"element={<Calls/>} />
      </Routes>
  );
}

export default App;
