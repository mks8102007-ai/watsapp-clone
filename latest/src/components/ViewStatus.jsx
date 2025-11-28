import React from "react";
import { useParams, Link } from "react-router-dom";

const statusImages = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
];

function ViewStatus() {
  const { id } = useParams();
  const index = Number(id) - 1;

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        position: "relative",
        backgroundColor: "#000",
      }}
    >
      {/* BACK BUTTON */}
      <Link
        to="/status"
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          color: "white",
          fontSize: "24px",
          textDecoration: "none",
        }}
      >
        ⬅
      </Link>

      {/* IMAGE */}
      <img
        src={statusImages[index]}
        alt="full-status"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
    </div>
  );
}

export default ViewStatus;
