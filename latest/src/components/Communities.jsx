import React from "react";

const communities = [
  {
    id: 1,
    name: "Tech Community",
    desc: "Latest tech news & discussions",
    members: "230 members",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  {
    id: 2,
    name: "Fitness Group",
    desc: "Daily workout tips & challenges",
    members: "120 members",
    img: "https://images.unsplash.com/photo-1554284126-5a17d56f3519"
  },
  {
    id: 3,
    name: "Food Lovers",
    desc: "Share recipes & food photos",
    members: "345 members",
    img: "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9"
  },
  {
    id: 4,
    name: "Travel Explore",
    desc: "Best places to visit around the world",
    members: "410 members",
    img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429"
  }
];

function Communities() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        padding: "30px",
        backgroundColor: "#f5f5f5",
      }}
    >
      <h2 style={{ marginBottom: "25px" }}>Communities</h2>

      {communities.map((c) => (
        <div
          key={c.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            backgroundColor: "white",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            cursor: "pointer"
          }}
        >
          <img
            src={c.img}
            alt=""
            style={{
              width: "65px",
              height: "65px",
              borderRadius: "10px",
              objectFit: "cover"
            }}
          />

          <div>
            <h3 style={{ margin: "0", fontSize: "18px" }}>{c.name}</h3>
            <p style={{ margin: "5px 0", color: "#666" }}>{c.desc}</p>
            <p style={{ margin: "0", color: "#999", fontSize: "14px" }}>
              {c.members}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Communities;
