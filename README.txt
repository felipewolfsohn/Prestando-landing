# Prestando – Landing lista para GitHub + Vercel

Este paquete está listo para subir a **GitHub** y desplegar en **Vercel**.
Los leads se guardan en **Google Sheets** y llega un mail a **felipewolfsohn@gmail.com** en cada consulta.

## Pasos (GitHub + Vercel)

1) **GitHub**: creá un repo vacío (`prestando-landing`) y usá **Add file → Upload files** para subir estos archivos.
2) **Vercel**: Importá el repo (Import Third-Party Git Repository), framework **Other**, Deploy.
3) La web queda online en unos segundos (URL pública).

## Conectar Google Sheets + Emails

A) En **Google Drive**, creá una planilla llamada `Prestando Leads`. En la fila 1 pegá estas columnas:
timestamp, name, phone, email, role, notes, event, investor_amount, investor_months, investor_pmt, investor_total, borrower_purpose, borrower_appraised, borrower_months, borrower_maxLoan, borrower_loan, borrower_pmt, borrower_total, borrower_origFee

B) Abrí **Extensiones → Apps Script** en la planilla y pegá el contenido de `apps_script/Code.gs` (ya viene con tu email felipewolfsohn@gmail.com).

C) **Deploy → New deployment → Web app**:
- Execute as: **Me**
- Who has access: **Anyone**
- Copiá la **Web app URL**.

D) Editá `script.js` y reemplazá el valor de:
const WEB_APP_URL = "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE"
por la URL del punto C.

E) Volvé a Vercel y hacé un **redeploy** (o actualizá el repo en GitHub).

Listo: cada **envío** del formulario y **descarga de PDF** registra en la planilla y envía un mail a felipewolfsohn@gmail.com.
