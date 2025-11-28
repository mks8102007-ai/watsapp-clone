import React from "react";
import { useNavigate } from "react-router-dom";

function Groups() {
  const navigate = useNavigate();

  const groups = [
    {
      id: 1,
      name: "College Friends",
      lastMsg: "Tomorrow class cancelled! 🎉",
      img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    },
    {
      id: 2,
      name: "Family Group",
      lastMsg: "Dinner at 8 PM ❤️",
      img: "https://images.unsplash.com/photo-1503264116251-35a269479413",
    },
    {
      id: 3,
      name: "Project Team",
      lastMsg: "Final report ready ✔️",
      img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
    },
    {
      id: 4,
      name: "Sports Club",
      lastMsg: "Match at 6 AM tomorrow ⚽",
      img: "https://images.unsplash.com/photo-1508672019048-805c876b67e2",
    },
  ];

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "#ffffff",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          height: "70px",
          backgroundColor: "#075E54",
          color: "white",
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          fontSize: "22px",
          fontWeight: "600",
        }}
      >
        Groups
      </div>

      {/* GROUP LIST */}
      <div style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
        {groups.map((group) => (
          <div
            key={group.id}
            onClick={() => navigate("/chat")}
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#f7f7f7",
              padding: "12px",
              borderRadius: "10px",
              marginBottom: "10px",
              cursor: "pointer",
              boxShadow: "0px 1px 4px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={group.img}
              alt="group"
              style={{
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                marginRight: "15px",
                objectFit: "cover",
              }}
            />

            <div>
              <div style={{ fontSize: "18px", fontWeight: "600" }}>
                {group.name}
              </div>
              <div style={{ fontSize: "14px", color: "gray" }}>
                {group.lastMsg}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Groups;
