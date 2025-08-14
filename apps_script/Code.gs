const ADMIN_EMAIL = "felipewolfsohn@gmail.com"; // <-- ya configurado con tu email
const SHEET_NAME = "Hoja 1"; // nombre de la pestaña de la planilla

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
    const row = [
      data.timestamp || new Date().toISOString(),
      data.name || "", data.phone || "", data.email || "", data.role || "", data.notes || "", data.event || "",
      data.investor?.amount || "", data.investor?.months || "", data.investor?.pmt || "", data.investor?.total || "",
      data.borrower?.purpose || "", data.borrower?.appraised || "", data.borrower?.months || "", data.borrower?.maxLoan || "",
      data.borrower?.loan || "", data.borrower?.pmt || "", data.borrower?.total || "", data.borrower?.origFee || ""
    ];
    sh.appendRow(row);

    MailApp.sendEmail(
      ADMIN_EMAIL,
      `Nuevo lead Prestando — ${data.role || 'Consulta'}`,
      `Nombre: ${data.name}\nTel: ${data.phone}\nEmail: ${data.email}\nRol: ${data.role}\nNotas: ${data.notes}\nEvento: ${data.event}`
    );

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
