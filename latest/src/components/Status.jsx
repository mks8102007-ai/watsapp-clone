import React from "react";
import { Link } from "react-router-dom";

const statusImages = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
];

const statuses = [
  { id: 1, name: "Nature Lover", img: statusImages[0], time: "Today, 9:00 AM" },
  { id: 2, name: "Ocean Waves", img: statusImages[1], time: "Today, 7:10 AM" },
  { id: 3, name: "Green Forest", img: statusImages[2], time: "Yesterday, 8:20 PM" },
  { id: 4, name: "Sky Dreamer", img: statusImages[3], time: "Yesterday, 6:15 PM" },
];

function StatusPage() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        backgroundColor: "#ffffff",
        overflowY: "auto",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          height: "60px",
          backgroundColor: "#075E54",
          color: "white",
          padding: "15px",
          fontSize: "22px",
          display: "flex",
          alignItems: "center",
        }}
      >
        Status
      </div>

      {/* YOUR STATUS */}
      <div style={{ padding: "20px" }}>
        <h3 style={{ marginBottom: "10px", color: "#333" }}>My Status</h3>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            paddingBottom: "20px",
            borderBottom: "1px solid #ddd",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5"
            alt="your-status"
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
          <div>
            <div style={{ fontSize: "18px", fontWeight: "600" }}>My Status</div>
            <div style={{ color: "#777" }}>Tap to add status</div>
          </div>
        </div>

        {/* RECENT UPDATES */}
        <h3 style={{ margin: "20px 0 10px 0", color: "#333" }}>
          Recent Updates
        </h3>

        {statuses.map((s) => (
          <Link
            key={s.id}
            to={`/view-status/${s.id}`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              padding: "15px 0",
              borderBottom: "1px solid #eee",
              textDecoration: "none",
              color: "black",
            }}
          >
            <img
              src={s.img}
              alt="status"
              style={{
                width: "55px",
                height: "55px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #25D366",
              }}
            />
            <div>
              <div style={{ fontSize: "17px", fontWeight: "600" }}>
                {s.name}
              </div>
              <div style={{ color: "#777" }}>{s.time}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default StatusPage;