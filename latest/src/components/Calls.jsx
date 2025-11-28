import React from "react";

const callHistory = [
  { id: 1, name: "Sky Dreamer", type: "Incoming", time: "Today, 9:15 AM" },
  { id: 2, name: "Ocean Waves", type: "Outgoing", time: "Yesterday, 7:42 PM" },
  { id: 3, name: "Green Forest", type: "Missed", time: "Yesterday, 2:05 PM" },
  { id: 4, name: "Mountain Girl", type: "Incoming", time: "Monday, 11:30 AM" },
  { id: 5, name: "Nature Lover", type: "Missed", time: "Sunday, 8:10 PM" },
];

function Calls() {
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
          width: "100%",
          padding: "20px",
          backgroundColor: "#075E54",
          color: "white",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        Calls
      </div>

      {/* CALL LIST */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px",
          backgroundColor: "#f1f1f1",
        }}
      >
        {callHistory.map((call) => (
          <div
            key={call.id}
            style={{
              backgroundColor: "white",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "10px",
              boxShadow: "0px 2px 4px rgba(0,0,0,0.15)",
            }}
          >
            <div style={{ fontSize: "20px", fontWeight: "600" }}>
              {call.name}
            </div>
            <div style={{ color: "#444", fontSize: "15px", marginTop: "5px" }}>
              {call.type} — {call.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Calls;
