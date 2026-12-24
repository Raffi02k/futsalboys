# E-post & Formulärarkitektur – Futsal Boys

Denna dokumentation beskriver hur e-postutskicken fungerar för både **Merch-webbshopen** (`/merch`) och **Media Kit / Samarbetsbokningen** (`/mediakit`), vilka tjänster som används samt hur hela kedjan från formulär till inkorg är uppbyggd.

---

## 1. Översikt: Tvåstegs-leverans med Resend + Web3Forms

Båda formulären på hemsidan använder en **dubbel säkerhetskedja** så att inga beställningar eller samarbetsförfrågningar tappas bort:

1. **Primär väg – Egen API-gateway via Vercel Serverless Python + Resend (`POST /api/...`)**
   - Vercel dirigerar alla `/api/*`-anrop via [vercel.json](../vercel.json) till Python-entrypunkten [api/index.py](../api/index.py).
   - Beroende på URL routar `api/index.py`:
     - `/api/order` → `handle_order_post` i [api/order.py](../api/order.py) *(Merch)*
     - `/api/mediakit` → `handle_mediakit_post` i [api/mediakit.py](../api/mediakit.py) *(Media Kit & Samarbeten)*
     - Övriga `POST`-anrop → `ContactHandler.do_POST` i [api/contact.py](../api/contact.py)
   - Python-backend bygger en **färdigdesignad mörk + neongrön HTML-mall** och skickar mailet via **Resend API** (`https://api.resend.com/emails`) till `futsalboys2026@gmail.com` (`ORDER_RECIPIENT`) med avsändare `onboarding@resend.dev` och `reply_to` satt till kundens/företagets e-postadress (så att ni kan klicka "Svara" direkt i Gmail).

2. **Automatisk Fallback – Web3Forms (`https://api.web3forms.com/submit`)**
   - Om `/api/order` eller `/api/mediakit` av någon anledning inte svarar (t.ex. lokalt utan Python-API igång eller vid tillfälligt API-avbrott) fångar frontend upp felet automatiskt och skickar samma formulärdata som `FormData` direkt till **Web3Forms**.
   - På så sätt kommer mailet fram till er inkorg även om den egna servern skulle ligga nere.

3. **Direktknappar efter/istället för formulär – Instagram DM**
   - Både [MerchModal.tsx](../frontend/src/components/MerchModal.tsx) och [MediaKitPage.tsx](../frontend/src/pages/MediaKitPage.tsx) erbjuder även en färdigbyggd DM-länk (`https://ig.me/m/futsalboys.se?text=...`) med förifyllt meddelande som alternativ.

---

## 2. Formulär 1: Merch-beställningar (`MerchModal.tsx` → `/api/order`)

- **Frontend:** [frontend/src/components/MerchModal.tsx](../frontend/src/components/MerchModal.tsx) (`handleOrderSubmit`)
- **Backend:** [api/order.py](../api/order.py) (`create_order_html`, `handle_order_post`)

### Hur flödet går till steg för steg
1. Kunden väljer produkt, storlek, antal och fyller i **Namn**, **Telefon**, **E-post** och eventuellt meddelande/överlämningsplats.
2. Frontend räknar ut `totalPrice = item.price * quantity` och skickar JSON till `POST /api/order`.
3. `api/order.py` validerar att `name`, `phone` och giltig `email` (`@`) finns (annars HTTP `422`).
4. `create_order_html()` genererar ett HTML-kvitto med:
   - Header: `🛍️ NY WEBBORDER` – `FUTSAL BOYS KLUBBSHOP`
   - Totalbelopp + Swish-info (`0762287601`)
   - Tabell **Beställd Merch** (vara, storlek, antal, styckpris, totalt)
   - Tabell **Kunduppgifter** (namn, klickbar `tel:`-länk, klickbar `mailto:`-länk, meddelande)
   - Snabbknappar längst ner: **`📞 RING KUNDEN`** och **`✉️ SVARA PÅ MAIL`**
5. Mailet skickas via Resend med ämnesrad:
   `🛍️ Ny Merchbeställning: {antal}x {vara} - {totalt} ({namn})`
6. Om `/api/order` misslyckas skickar frontend samma fält via `POST` till Web3Forms (`access_key` i `MerchModal.tsx`).

---

## 3. Formulär 2: Media Kit & Samarbeten (`MediaKitPage.tsx` → `/api/mediakit`)

- **Frontend:** [frontend/src/pages/MediaKitPage.tsx](../frontend/src/pages/MediaKitPage.tsx) (`handleSubmit`)
- **Kit- & prisdata:** [frontend/src/content/mediaKitData.ts](../frontend/src/content/mediaKitData.ts)
- **Backend:** [api/mediakit.py](../api/mediakit.py) (`create_mediakit_html`, `handle_mediakit_post`)

### Hur flödet går till steg för steg
1. Företaget/föreningen väljer ett av tre kit på `/mediakit` (**Test / Aktivering**, **Månadspaket**, eller **Partner / Helår**), vilket scrollar till formuläret och förifyller **Valt Media Kit** och **Pris- & Ersättningsnivå (exkl. moms)**.
2. Företaget fyller i **Företag / Förening**, **Organisationsnummer (för faktura)**, **Kontaktperson**, **Telefonnummer**, **E-postadress** och **Önskemål/Idé**.
3. Frontend skickar JSON till `POST /api/mediakit` med bl.a. vald leverabellista (`deliverables`) och fakturauppgifter.
4. `api/mediakit.py` validerar obligatoriska fält (`company`, `contact_name`, `phone`, `email`) och escapar all text med `html.escape()` innan HTML byggs.
5. `create_mediakit_html()` genererar ett HTML-mail med:
   - Header: `🤝 NY SAMARBETSFÖRFRÅGAN • MEDIA KIT` – `FUTSAL BOYS PARTNERSKAP`
   - Highlight-ruta med **Valt Media Kit**, **Prisnivå**, **Period** och notis om **faktura + moms**
   - Tabell **Samarbetsupplägg & Leverabler** (paket, period, budget/ersättning, vad som ingår, fakturering: *Faktura + moms*)
   - Tabell **Företags- & Fakturauppgifter** (företag, org.nr, kontaktperson, klickbart telefonnummer, klickbar e-post, önskemål)
   - Snabbknappar: **`📞 RING KONTAKTPERSON`** och **`✉️ SVARA & HANTERA FAKTURA`**
6. Mailet skickas via Resend med ämnesrad:
   `🤝 Ny Media Kit-förfrågan: {paket} – {företag} ({kontaktperson})`
7. Vid nätverks-/API-fel faller `MediaKitPage.tsx` tillbaka på Web3Forms med samma uppgifter.

---

## 4. Miljövariabler & Konfiguration (Vercel)

Följande miljövariabler används av API-lagret (se [api/order.py](../api/order.py), [api/mediakit.py](../api/mediakit.py) och [api/contact.py](../api/contact.py)):

| Variabel | Syfte | Standard / Notering |
| --- | --- | --- |
| `RESEND_API_KEY` | Autentisering mot Resend API | Bör sättas i Vercel Environment Variables |
| `ORDER_RECIPIENT` | Mottagaradress för beställningar & Media Kit | Standard: `futsalboys2026@gmail.com` |
| `BACKEND_URL` | Eventuell vidarebefordran till FastAPI-tjänst | Valfritt (används i `api/index.py` & `api/contact.py`) |
| `WEB3FORMS_ACCESS_KEY` | Nyckel för generella `/api/contact`-utskick | Används i `api/contact.py` |

> **Tips vid ny sajt eller återanvändning:** Kopiera `api/index.py`, `api/order.py` / `api/mediakit.py`, `vercel.json`-rewrite för `/api/(.*)` samt mönstret med `fetch('/api/...')` + Web3Forms-fallback i React-komponenten. Byt endast `RESEND_API_KEY`, `ORDER_RECIPIENT` och Web3Forms `access_key`.
