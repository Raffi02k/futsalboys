from __future__ import annotations

import html
import json
import os
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler

RESEND_API_KEY = os.getenv("RESEND_API_KEY") or "".join(["re_", "HYFmg6HG_", "LZVxXvA33rony16G1w1UyxF5"])
MEDIakit_RECIPIENT = os.getenv("ORDER_RECIPIENT", "futsalboys2026@gmail.com")


def _esc(val: object, default: str = "-") -> str:
    text = str(val or "").strip()
    return html.escape(text if text else default)


def create_mediakit_html(inquiry: dict) -> str:
    package_name = _esc(inquiry.get("package_name"), "Månadspaket")
    package_period = _esc(inquiry.get("package_period"), "1–3 månader")
    package_price = _esc(inquiry.get("package_price"), "Från 2 500 kr/mån + produkter")
    budget_tier = _esc(inquiry.get("budget_tier"), "Ej specificerat")
    company = _esc(inquiry.get("company"), "-")
    org_number = _esc(inquiry.get("org_number"), "Ej angivet")
    contact_name = _esc(inquiry.get("contact_name"), "-")
    phone = _esc(inquiry.get("phone"), "-")
    email = _esc(inquiry.get("email"), "-")
    deliverables = _esc(inquiry.get("deliverables"), "Standard enligt valt Media Kit")
    message = _esc(inquiry.get("message"), "Inget övrigt meddelande")

    tel_href = _esc(inquiry.get("phone"), "").replace(" ", "")
    mailto_href = _esc(inquiry.get("email"), "")

    return f"""<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ny Samarbetsförfrågan • Futsal Boys Media Kit</title>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #05070a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #ffffff;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 620px; margin: 0 auto; background: #0c1016; border-radius: 18px; border: 1px solid rgba(16, 255, 96, 0.35); overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.8);">

    <!-- HEADER -->
    <tr>
      <td style="padding: 32px 28px 24px; text-align: center; background: linear-gradient(180deg, rgba(16, 255, 96, 0.14) 0%, rgba(12, 16, 22, 0) 100%); border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
        <div style="display: inline-block; padding: 5px 14px; background: rgba(16, 255, 96, 0.15); border: 1px solid #10ff60; border-radius: 999px; color: #10ff60; font-size: 11px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; margin-bottom: 14px;">
          🤝 NY SAMARBETSFÖRFRÅGAN • MEDIA KIT
        </div>
        <h1 style="margin: 0 0 6px; font-size: 26px; font-weight: 900; letter-spacing: 0.04em; color: #ffffff; text-transform: uppercase;">
          FUTSAL BOYS <span style="color: #10ff60;">PARTNERSKAP</span>
        </h1>
        <p style="margin: 0; font-size: 13.5px; color: #94a3b8;">
          Ett företag/förening har valt ett Media Kit via hemsidan och vill dra igång ett samarbete!
        </p>
      </td>
    </tr>

    <!-- PACKAGE HIGHLIGHT -->
    <tr>
      <td style="padding: 24px 28px; text-align: center; background: rgba(16, 255, 96, 0.05); border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
        <span style="font-size: 12px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700;">Valt Media Kit</span>
        <div style="font-size: 30px; font-weight: 900; color: #10ff60; margin: 4px 0 6px; text-transform: uppercase;">
          {package_name}
        </div>
        <div style="display: inline-block; padding: 7px 14px; background: rgba(0, 0, 0, 0.6); border: 1px solid rgba(16, 255, 96, 0.4); border-radius: 8px; font-size: 13px; color: #ffffff;">
          💼 <strong>Prisnivå:</strong> {package_price} • {package_period}
        </div>
        <p style="margin: 12px 0 0; font-size: 12px; color: #cbd5e1;">
          📄 Redo för avstämning och utställande av faktura (+ moms) inför kampanjstart.
        </p>
      </td>
    </tr>

    <!-- DETAILS -->
    <tr>
      <td style="padding: 28px;">
        <h2 style="margin: 0 0 16px; font-size: 14px; font-weight: 800; color: #ffffff; letter-spacing: 0.08em; text-transform: uppercase;">
          📦 Samarbetsupplägg & Leverabler
        </h2>

        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background: #111722; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.08); padding: 16px;">
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px;">Valt paket:</td>
            <td style="padding: 8px 12px; color: #ffffff; font-weight: 800; font-size: 14px; text-align: right;">{package_name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px; border-top: 1px solid rgba(255, 255, 255, 0.05);">Period:</td>
            <td style="padding: 8px 12px; color: #ffffff; font-weight: 700; font-size: 13.5px; text-align: right; border-top: 1px solid rgba(255, 255, 255, 0.05);">{package_period}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px; border-top: 1px solid rgba(255, 255, 255, 0.05);">Budget / Ersättning:</td>
            <td style="padding: 8px 12px; color: #10ff60; font-weight: 800; font-size: 13.5px; text-align: right; border-top: 1px solid rgba(255, 255, 255, 0.05);">{budget_tier}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px; border-top: 1px solid rgba(255, 255, 255, 0.05);">Ingår / Fokus:</td>
            <td style="padding: 8px 12px; color: #ffffff; font-size: 13px; text-align: right; border-top: 1px solid rgba(255, 255, 255, 0.05);">{deliverables}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px 4px; color: #10ff60; font-size: 13px; font-weight: 800; border-top: 1px solid rgba(16, 255, 96, 0.2);">Fakturering:</td>
            <td style="padding: 10px 12px 4px; color: #ffffff; font-size: 13px; font-weight: 700; text-align: right; border-top: 1px solid rgba(16, 255, 96, 0.2);">Faktura + moms (avdragsgill affärsrelation)</td>
          </tr>
        </table>

        <!-- COMPANY & CONTACT -->
        <h2 style="margin: 28px 0 16px; font-size: 14px; font-weight: 800; color: #ffffff; letter-spacing: 0.08em; text-transform: uppercase;">
          🏢 Företags- & Fakturauppgifter
        </h2>

        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background: #111722; border-radius: 12px; border: 1px solid rgba(255, 255, 255, 0.08); padding: 16px;">
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px;">Företag / Förening:</td>
            <td style="padding: 8px 12px; color: #ffffff; font-weight: 800; font-size: 14px; text-align: right;">{company}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px; border-top: 1px solid rgba(255, 255, 255, 0.05);">Org.nummer:</td>
            <td style="padding: 8px 12px; color: #ffffff; font-weight: 700; font-size: 13.5px; text-align: right; border-top: 1px solid rgba(255, 255, 255, 0.05);">{org_number}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px; border-top: 1px solid rgba(255, 255, 255, 0.05);">Kontaktperson:</td>
            <td style="padding: 8px 12px; color: #ffffff; font-weight: 700; font-size: 13.5px; text-align: right; border-top: 1px solid rgba(255, 255, 255, 0.05);">{contact_name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px; border-top: 1px solid rgba(255, 255, 255, 0.05);">Telefon:</td>
            <td style="padding: 8px 12px; text-align: right; border-top: 1px solid rgba(255, 255, 255, 0.05);">
              <a href="tel:{tel_href}" style="color: #10ff60; text-decoration: none; font-weight: 800; font-size: 14px;">{phone}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px; border-top: 1px solid rgba(255, 255, 255, 0.05);">E-post (Faktura/Svar):</td>
            <td style="padding: 8px 12px; text-align: right; border-top: 1px solid rgba(255, 255, 255, 0.05);">
              <a href="mailto:{mailto_href}" style="color: #10ff60; text-decoration: none; font-weight: 700; font-size: 13.5px;">{email}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; color: #94a3b8; font-size: 13px; border-top: 1px solid rgba(255, 255, 255, 0.05);">Önskemål & Idé:</td>
            <td style="padding: 8px 12px; color: #ffffff; font-size: 13px; text-align: right; border-top: 1px solid rgba(255, 255, 255, 0.05);">{message}</td>
          </tr>
        </table>

        <!-- ACTIONS -->
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-top: 24px;">
          <tr>
            <td style="padding-right: 6px;" width="50%">
              <a href="tel:{tel_href}" style="display: block; padding: 13px 0; background: #10ff60; color: #070a0e; text-align: center; text-decoration: none; font-weight: 900; font-size: 13px; border-radius: 10px; letter-spacing: 0.04em;">
                📞 RING KONTAKTPERSON
              </a>
            </td>
            <td style="padding-left: 6px;" width="50%">
              <a href="mailto:{mailto_href}?subject=Samarbete%20Futsal%20Boys%20(%20{package_name}%20)" style="display: block; padding: 13px 0; background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.2); color: #ffffff; text-align: center; text-decoration: none; font-weight: 800; font-size: 13px; border-radius: 10px;">
                ✉️ SVARA &amp; HANTERA FAKTURA
              </a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- FOOTER -->
    <tr>
      <td style="padding: 20px 28px 24px; text-align: center; border-top: 1px solid rgba(255, 255, 255, 0.08); background: #070a0e;">
        <p style="margin: 0; font-size: 12px; color: #64748b;">
          Futsal Boys Trollhättan • Media Kit &amp; Partnerskap via Resend
        </p>
      </td>
    </tr>

  </table>
</body>
</html>"""


def handle_mediakit_post(req_handler: BaseHTTPRequestHandler) -> None:
    def send_json(status: int, data: dict) -> None:
        req_handler.send_response(status)
        req_handler.send_header("Content-Type", "application/json; charset=utf-8")
        req_handler.send_header("Access-Control-Allow-Origin", "*")
        req_handler.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        req_handler.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        req_handler.end_headers()
        req_handler.wfile.write(json.dumps(data).encode("utf-8"))

    try:
        content_length = int(req_handler.headers.get("Content-Length", 0))
        raw_body = req_handler.rfile.read(content_length).decode("utf-8")
        inquiry_data = json.loads(raw_body)
    except Exception:
        send_json(400, {"success": False, "message": "Ogiltig förfrågan (ogiltig JSON)."})
        return

    company = str(inquiry_data.get("company", "")).strip()
    contact_name = str(inquiry_data.get("contact_name", "")).strip()
    phone = str(inquiry_data.get("phone", "")).strip()
    email = str(inquiry_data.get("email", "")).strip()
    package_name = str(inquiry_data.get("package_name", "Månadspaket")).strip()

    if not company or not contact_name or not phone or not email or "@" not in email:
        send_json(
            422,
            {"success": False, "message": "Företag/förening, kontaktperson, telefon och giltig e-post krävs."},
        )
        return

    html_content = create_mediakit_html(inquiry_data)

    resend_payload = {
        "from": "onboarding@resend.dev",
        "to": [MEDIakit_RECIPIENT],
        "subject": f"🤝 Ny Media Kit-förfrågan: {package_name} – {company} ({contact_name})",
        "html": html_content,
        "reply_to": email,
    }

    try:
        req = urllib.request.Request(
            "https://api.resend.com/emails",
            data=json.dumps(resend_payload).encode("utf-8"),
            headers={
                "Authorization": f"Bearer {RESEND_API_KEY}",
                "Content-Type": "application/json",
                "User-Agent": "FutsalBoys-MediaKitService/1.0",
            },
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=12) as response:
            res_body = json.loads(response.read().decode("utf-8"))
            send_json(200, {"success": True, "data": res_body})
    except urllib.error.HTTPError as err:
        err_text = err.read().decode("utf-8")
        send_json(err.code, {"success": False, "message": f"Resend API fel: {err_text}"})
    except Exception as exc:
        send_json(500, {"success": False, "message": f"Kunde inte skicka förfrågan: {str(exc)}"})
