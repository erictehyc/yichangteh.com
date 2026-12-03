import { ImageResponse } from "next/og";

export const alt = "Yi Chang (Eric) Teh – Full Stack Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#000",
          color: "#fff",
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 700 }}>Yi Chang (Eric) Teh</div>
        <div style={{ fontSize: 44, color: "#d8b4fe", marginTop: 24 }}>
          Full Stack Engineer
        </div>
        <div style={{ fontSize: 32, color: "#a3a3a3", marginTop: 40 }}>
          React · Next.js · TypeScript · Node.js
        </div>
        <div style={{ fontSize: 28, color: "#737373", marginTop: 64 }}>
          yichangteh.com
        </div>
      </div>
    ),
    size
  );
}
