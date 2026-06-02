import type { CardTemplate } from "./types";

function escapeHtml(str: string): string {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function katyushaPromoHtml(fields: Record<string, string>): string {
    const tagline = escapeHtml(fields.tagline || "Россию умом не понять —\nдизайном можно.").replace(/\n/g, "<br>");

    return `<div style="position:relative;width:520px;height:295px;background:#0f0f0f;color:#f0ede8;overflow:hidden;font-family:Arial,Helvetica,sans-serif;">
  <div style="position:absolute;top:12px;left:12px;width:16px;height:16px;border-top:1px solid #f0ede8;border-left:1px solid #f0ede8;"></div>
  <div style="position:absolute;top:12px;right:12px;width:16px;height:16px;border-top:1px solid #f0ede8;border-right:1px solid #f0ede8;"></div>
  <div style="position:absolute;bottom:12px;left:12px;width:16px;height:16px;border-bottom:1px solid #f0ede8;border-left:1px solid #f0ede8;"></div>
  <div style="position:absolute;bottom:12px;right:12px;width:16px;height:16px;border-bottom:1px solid #f0ede8;border-right:1px solid #f0ede8;"></div>
  <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;">
    <span style="font-size:90px;font-weight:900;line-height:1;letter-spacing:-0.03em;">katyusha</span>
  </div>
  <div style="position:absolute;left:32px;right:32px;top:62%;display:flex;align-items:center;gap:12px;">
    <span style="font-size:7px;text-transform:uppercase;letter-spacing:0.15em;white-space:nowrap;opacity:0.9;">+ СТУДИЯ ДИЗАЙНА</span>
    <div style="flex:1;height:1px;background:#f0ede8;opacity:0.3;"></div>
    <span style="font-size:7px;text-transform:uppercase;letter-spacing:0.15em;white-space:nowrap;opacity:0.9;">MAGNITOGORSK → WORLDWIDE</span>
  </div>
  <div style="position:absolute;bottom:28px;left:32px;max-width:55%;">
    <p style="font-size:9px;font-weight:bold;line-height:1.5;margin:0;">${tagline}</p>
  </div>
  <div style="position:absolute;bottom:28px;right:32px;">
    <span style="font-size:7px;opacity:0.6;letter-spacing:0.1em;">EST. 2023 — ∞</span>
  </div>
</div>`;
}

function katyushaTeamHtml(fields: Record<string, string>): string {
    const tags = ["GFX", "SOUND", "ВЕБ", "DEVELOP", "2D", "VFX", "3D"];
    const tagPills = tags
        .map(
            (t) =>
                `<span style="display:inline-block;padding:2px 10px;font-size:8px;text-transform:uppercase;letter-spacing:0.1em;border:1px solid rgba(240,237,232,0.4);border-radius:999px;">${t}</span>`,
        )
        .join(" ");

    const telegram1 = escapeHtml(fields.telegram1 || "@oggri4");
    const telegram2 = fields.telegram2 ? `<p style="font-size:9px;line-height:1.4;margin:0;">${escapeHtml(fields.telegram2)}</p>` : "";
    const email = escapeHtml(fields.email || "googlrct@gmail.com");
    const social1 = fields.social1 ? `<p style="font-size:9px;line-height:1.4;margin:0;">${escapeHtml(fields.social1)}</p>` : "";
    const social2 = fields.social2 ? `<p style="font-size:9px;line-height:1.4;margin:0;">${escapeHtml(fields.social2)}</p>` : "";

    return `<div style="position:relative;width:560px;height:315px;background:#111111;color:#f0ede8;overflow:hidden;font-family:Arial,Helvetica,sans-serif;display:flex;flex-direction:column;">
  <div style="position:absolute;top:20px;right:24px;">
    <span style="font-size:8px;text-transform:uppercase;letter-spacing:0.18em;opacity:0.7;">KATYUSHA.TEAM</span>
  </div>
  <div style="padding:48px 32px 0;">
    <div style="font-size:22px;font-weight:900;line-height:1.2;letter-spacing:-0.02em;margin-bottom:12px;">
      <span>визуал. движение. </span><span style="color:#555555;">цифровая</span><span> среда.</span>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">${tagPills}</div>
  </div>
  <div style="margin-top:auto;padding:0 32px 20px;">
    <div style="height:1px;background:rgba(240,237,232,0.15);margin-bottom:14px;"></div>
    <div style="display:flex;gap:0;">
      <div style="flex:1;">
        <p style="font-size:7px;text-transform:uppercase;letter-spacing:0.15em;opacity:0.5;margin:0 0 5px;">TELEGRAM</p>
        <p style="font-size:9px;line-height:1.4;margin:0;">${telegram1}</p>
        ${telegram2}
      </div>
      <div style="flex:1;">
        <p style="font-size:7px;text-transform:uppercase;letter-spacing:0.15em;opacity:0.5;margin:0 0 5px;">MAIL</p>
        <p style="font-size:9px;line-height:1.4;margin:0;">${email}</p>
      </div>
      <div style="flex:1;text-align:right;">
        <p style="font-size:7px;text-transform:uppercase;letter-spacing:0.15em;opacity:0.5;margin:0 0 5px;">SOCIAL</p>
        ${social1}${social2}
      </div>
    </div>
  </div>
</div>`;
}

function genericCardHtml(template: CardTemplate, fields: Record<string, string>): string {
    const rows = template.fields
        .map(
            (f) =>
                `<tr><td style="font-size:9px;text-transform:uppercase;letter-spacing:0.1em;color:#888;padding:4px 12px 4px 0;width:100px;">${escapeHtml(f.label)}</td><td style="font-size:13px;color:#0f0f0f;padding:4px 0;">${escapeHtml(fields[f.key] || "")}</td></tr>`,
        )
        .join("");

    return `<div style="width:520px;padding:32px;background:#ffffff;border:1px solid #e4e4de;font-family:Arial,Helvetica,sans-serif;">
  <p style="font-size:9px;text-transform:uppercase;letter-spacing:0.2em;color:#c8a96e;margin:0 0 20px;">Katyusha Studio</p>
  <table style="border-collapse:collapse;width:100%;">${rows}</table>
</div>`;
}

export function getCardHtml(templateId: string, fields: Record<string, string>, template?: CardTemplate): string {
    if (templateId === "katyusha-promo") return katyushaPromoHtml(fields);
    if (templateId === "katyusha-team") return katyushaTeamHtml(fields);
    if (template) return genericCardHtml(template, fields);
    return "";
}
