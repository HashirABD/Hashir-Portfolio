import { ImageResponse } from "next/og";

export const alt = "Hashir Abdullah — AI Agents & Custom Web Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          backgroundColor: "#0A0A0B",
          padding: "80px 100px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 400,
            color: "#FFFFFF",
            lineHeight: 1.1,
            marginBottom: 28,
            letterSpacing: "-0.02em",
            fontFamily: "Georgia, serif",
          }}
        >
          Hashir Abdullah
        </div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 500,
            color: "#E8B04B",
            lineHeight: 1.2,
            marginBottom: 20,
            fontFamily: "sans-serif",
          }}
        >
          AI Agents &amp; Custom Web Developer
        </div>
        <div
          style={{
            fontSize: 28,
            fontWeight: 400,
            color: "#8A8A8F",
            lineHeight: 1.2,
            fontFamily: "sans-serif",
          }}
        >
          Embedded Systems and Silicon Verification | UET Lahore
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
