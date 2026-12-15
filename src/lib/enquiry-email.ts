import { company } from "../content/company.ts";
import type { Enquiry } from "./enquiry.ts";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function quotationEmail(enquiry: Enquiry, serviceName: string, siteOrigin: string) {
  const { fullName, phone, email, location, message } = enquiry;
  const details = [
    ["Name", fullName],
    ["Phone", phone],
    ["Email", email || "Not supplied"],
    ["Service", serviceName],
    ["Site location", location],
  ];

  const detailRows = details.map(([label, value]) => `
    <tr>
      <th scope="row" width="27%" align="left" valign="top" style="padding:9px 10px 9px 0;border-bottom:1px solid #dce5f1;color:#41536e;font-size:13px;line-height:20px">${label}</th>
      <td valign="top" style="padding:9px 0;border-bottom:1px solid #dce5f1;color:#101a35;font-size:15px;line-height:20px;word-break:break-word">${escapeHtml(value)}</td>
    </tr>`).join("");

  const contactUrl = email
    ? `mailto:${encodeURIComponent(email).replaceAll("%40", "@")}`
    : `tel:${encodeURIComponent(phone).replace("%2B", "+")}`;
  const contactLabel = email ? "Reply to customer" : "Call customer";
  const requirements = escapeHtml(message).replace(/\r\n?|\n/g, "<br>");
  const logoUrl = escapeHtml(new URL(company.logo, siteOrigin).href);

  return {
    subject: "New website quotation enquiry",
    text: [...details.map(([label, value]) => `${label}: ${value}`), "", message].join("\n"),
    html: `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>New website quotation enquiry</title></head>
<body style="margin:0;background-color:#edf3f9;font-family:Arial,Helvetica,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#edf3f9">
  <tr><td align="center" style="padding:22px 12px">
    <!--[if mso]><table role="presentation" width="600" align="center" cellspacing="0" cellpadding="0"><tr><td><![endif]-->
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="max-width:600px;border:1px solid #dce5f1;border-radius:12px">
      <tr><td bgcolor="#00c6ed" height="5" style="font-size:0;line-height:0;border-radius:12px 12px 0 0">&nbsp;</td></tr>
      <tr><td bgcolor="#101a35" style="padding:24px;color:#ffffff">
        <table role="presentation" cellspacing="0" cellpadding="0" style="margin-bottom:19px">
          <tr>
            <td valign="middle" style="padding-right:12px"><img src="${logoUrl}" width="48" height="48" alt="" style="display:block;border:0;border-radius:50%"></td>
            <td valign="middle">
              <p style="margin:0;color:#00c6ed;font-size:16px;font-weight:bold;letter-spacing:1px">INFO LANKA</p>
              <p style="margin:5px 0 0;color:#c7d9eb;font-size:12px;line-height:17px">Security &amp; Investigation (Pvt) Ltd.</p>
            </td>
          </tr>
        </table>
        <h1 style="margin:0;color:#ffffff;font-size:26px;line-height:32px">New website quotation enquiry</h1>
      </td></tr>
      <tr><td style="padding:22px 24px 24px;color:#101a35">
        <h2 style="margin:0 0 5px;font-size:18px;line-height:24px">Customer details</h2>
        <table width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed">${detailRows}</table>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-top:20px;table-layout:fixed">
          <tr><td bgcolor="#eaf5fb" style="padding:13px 15px;border-left:4px solid #00a9d4;border-radius:4px">
            <h2 style="margin:0 0 7px;font-size:16px;line-height:21px">Security requirements</h2>
            <p style="margin:0;font-size:15px;line-height:23px;word-break:break-word">${requirements}</p>
          </td></tr>
        </table>
        <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:20px">
          <tr><td bgcolor="#292680" style="border-radius:6px"><a href="${contactUrl}" style="display:inline-block;border:1px solid #292680;padding:11px 18px;color:#ffffff;font-size:14px;font-weight:bold;text-decoration:none">${contactLabel}</a></td></tr>
        </table>
      </td></tr>
      <tr><td bgcolor="#f3f6fb" style="padding:13px 24px;border-radius:0 0 12px 12px;color:#41536e;font-size:12px;line-height:18px">Submitted through the Info Lanka Security website.</td></tr>
    </table>
    <!--[if mso]></td></tr></table><![endif]-->
  </td></tr>
</table>
</body>
</html>`,
  };
}
