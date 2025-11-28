import React from "react";
import { Link, useNavigate } from "react-router-dom";

const natureImages = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
];

const chats = [
  { id: 1, name: "Nature Lover", img: natureImages[0], msg: "Enjoying sunset 🌅" },
  { id: 2, name: "Ocean Waves", img: natureImages[1], msg: "Calm & peaceful 🌊" },
  { id: 3, name: "Green Forest", img: natureImages[2], msg: "Nature heals 🌿" },
  { id: 4, name: "Mountain Girl", img: natureImages[3], msg: "Hiking today ⛰️" },
  { id: 5, name: "Sky Dreamer", img: natureImages[4], msg: "Blue sky mood ☁️" },
];

function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        backgroundColor: "#ffffff",
      }}
    >
      {/* LEFT SIDEBAR */}
      <div
        style={{
          width: "20%",
          backgroundColor: "#075E54",
          color: "white",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          fontSize: "18px",
          fontWeight: "600",
        }}
      >
        <Link 
          to="/home"
          style={{ textDecoration: "none", color: "white", marginBottom: "20px" }}
        >
          Chats
        </Link>

        <Link 
          to="/status" 
          style={{ textDecoration: "none", color: "white", marginBottom: "20px" }}
        >
          Status
        </Link>

        <Link 
          to="/groups" 
          style={{ textDecoration: "none", color: "white", marginBottom: "20px" }}
        >
          Groups
        </Link>

        <Link 
          to="/communities" 
          style={{ textDecoration: "none", color: "white", marginBottom: "20px" }}
        >
          Communities
        </Link>

        <Link 
          to="/calls" 
          style={{ textDecoration: "none", color: "white", marginBottom: "20px" }}
        >
          Calls
        </Link>
      </div>

      {/* RIGHT CHAT LIST */}
      <div
        style={{
          width: "80%",
          padding: "20px",
          overflowY: "auto",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Chats</h2>

        {chats.map((c) => (
          <div
            key={c.id}
            onClick={() => navigate(`/chat/${c.id}`)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              padding: "15px",
              borderBottom: "1px solid #ddd",
              cursor: "pointer",
            }}
          >
            <img
              src={c.img}
              alt="dp"
              style={{
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />

            <div>
              <div style={{ fontSize: "18px", fontWeight: "600" }}>{c.name}</div>
              <div style={{ color: "#555" }}>{c.msg}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
