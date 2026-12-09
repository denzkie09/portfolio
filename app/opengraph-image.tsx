import { ImageResponse } from "next/og";

export const alt = "John Denlie Pahang | Developer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#07060d",
          color: "#e8e6f2",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#8b5cf6" }}>
          ~/portfolio $ npm run explore
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 84,
            fontWeight: 700,
          }}
        >
          John Denlie Pahang
        </div>
        <div style={{ display: "flex", marginTop: 16, fontSize: 36, color: "#8b87a3" }}>
          Full-stack developer
        </div>
      </div>
    ),
    size
  );
}