import { ImageResponse } from "next/og";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "78px",
        color: "white",
        background:
          "linear-gradient(125deg, #0b1d52 0%, #183b84 60%, #a7192d 100%)",
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: 4,
          color: "#f1c4cb",
        }}
      >
        ALLIANCE SPECIALTY CLINIC
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          maxWidth: 880,
          marginTop: 28,
          fontFamily: "serif",
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.05,
        }}
      >
        <span>Your Health.</span>
        <span>Our Commitment.</span>
      </div>
      <div style={{ marginTop: 32, fontSize: 30, color: "#f5f6fa" }}>
        Patient-centered care, consultations, and diagnostics in Addis Ababa.
      </div>
    </div>,
    size,
  );
}
