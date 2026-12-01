import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Kinal Kotheeya — Frontend Engineer (React.js)";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#E8D2B5",
          color: "#590907",
          padding: 80,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 120,
            height: 120,
            borderRadius: 28,
            backgroundColor: "#590907",
            color: "#E8D2B5",
            fontSize: 64,
            fontWeight: 700,
            marginBottom: 40,
          }}
        >
          KK
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -1 }}>
          Kinal Kotheeya
        </div>
        <div
          style={{
            fontSize: 34,
            marginTop: 16,
            color: "#590907",
            opacity: 0.85,
          }}
        >
          Frontend Engineer — React.js
        </div>
        <div
          style={{
            fontSize: 24,
            marginTop: 28,
            opacity: 0.7,
            textAlign: "center",
            maxWidth: 900,
          }}
        >
          {site.description}
        </div>
      </div>
    ),
    { ...size }
  );
}
