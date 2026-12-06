import { ImageResponse } from "next/og";

import { siteSettings } from "@/data/site";

export const socialImageAlt = "Javier Sánchez Lancha | Backend Software Engineer";
export const socialImageSize = {
  width: 1200,
  height: 630,
};
export const socialImageContentType = "image/png";

export function renderSocialImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "74px 84px", backgroundColor: "#f7f6f2", color: "#172331" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 28, fontWeight: 700 }}>
          <svg aria-hidden="true" fill="#2647c4" height="48" viewBox="0 0 64 64" width="48">
            <path d="M8 16H37L50 8H21Z M8 36H37L50 28H21Z M8 56H37L50 48H21Z" />
          </svg>
          {siteSettings.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 46, fontSize: 84, fontWeight: 700, letterSpacing: "-5px", lineHeight: 1 }}>
          <span>Backend</span>
          <span>Software Engineer</span>
        </div>
        <div style={{ display: "flex", marginTop: 35, paddingTop: 24, borderTop: "1px solid #d4dbe3", color: "#2647c4", fontSize: 28 }}>
          Java · Spring · REST APIs · SAP Commerce Cloud
        </div>
      </div>
    ),
    socialImageSize,
  );
}
