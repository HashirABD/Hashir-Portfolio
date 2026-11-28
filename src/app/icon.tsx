import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 20,
          background: "#0A0A0B",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#E8B04B",
          borderRadius: "8px",
          border: "1.5px solid #E8B04B",
          fontFamily: "serif",
          fontWeight: 700,
        }}
      >
        H
      </div>
    ),
    {
      ...size,
    }
  );
}
