import React, { useState } from "react";

function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const sendMessage = () => {
    if (text.trim() !== "") {
      setMessages([...messages, text]);
      setText("");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        backgroundColor: "#0B141A",
        display: "flex",
        flexDirection: "column",
        color: "white",
      }}
    >
      {/* Header */}
      <div
        style={{
          backgroundColor: "#128C7E",
          padding: "15px",
          fontSize: "20px",
          fontWeight: "bold",
        }}
      >
        Friend
      </div>

      {/* Chat Messages */}
      <div style={{ flex: 1, padding: "15px", overflowY: "scroll" }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              marginBottom: "10px",
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <div
              style={{
                backgroundColor: "#25D366",
                padding: "10px 15px",
                borderRadius: "10px",
                maxWidth: "70%",
              }}
            >
              {msg}
            </div>
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div
        style={{
          display: "flex",
          padding: "10px",
          backgroundColor: "#1F2C33",
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message"
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            backgroundColor: "#25D366",
            border: "none",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer"
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatPage;
