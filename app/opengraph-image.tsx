import { ImageResponse } from "next/og";

import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.title}. Home loans in ${site.market}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview picture shown when a link to the site is texted or shared. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#102a43",
          color: "#faf8f5",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#dcefec" }}>
          {site.title}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 44, lineHeight: 1.25 }}>
            Home loans in {site.market}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "2px solid #243b53",
            paddingTop: 28,
            fontSize: 30,
            color: "#dcefec",
          }}
        >
          Local pre-approvals. Call or text your loan officer directly.
        </div>
      </div>
    ),
    size,
  );
}
