/********************************
 * QR EMAIL SENDER
 ********************************/
function sendQRCodes() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const lastRow = sheet.getLastRow();

  // Skip header row (row 1)
  for (let row = 2; row <= lastRow; row++) {
    const name = sheet.getRange(row, 3).getValue();   // C: Name
    let email = sheet.getRange(row, 4).getValue();    // D: Email
    const qrSent = sheet.getRange(row, 5).getValue(); // E: QR_SENT

    if (email) email = email.toString().trim();

    if (email && email.includes("@") && qrSent !== "YES") {
      const qrUrl =
        "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" +
        encodeURIComponent(email);

      const qrBlob = UrlFetchApp.fetch(qrUrl).getBlob().setName("qr.png");

      MailApp.sendEmail({
        to: email,
        subject: "IIT Madras | Reminder for ZeroToOne X Pratham Mittal Session",
        htmlBody: `
          <p>Hello ${name},</p>
          
          <p>Reminder for the exclusive closed-door session with <b>Pratham Mittal<b><p>
          <p><b>Don't miss the chance to ask your questions to the shark personally!!<b><p>

          <p>Details for the session:<p>
          <p><b>Date: <b>8th February, 2026<p>
          <p><b>Time: <b>2:30 PM<p>
          <p><b>Location: <b>TTJ Hall, IC&SR Building, IIT Madras.(Google Maps: https://maps.app.goo.gl/8aPHc46a7y4fPya5A?g_st=iw)<p>
          
          <p style="font-size:18px;color:red;">Please Note: The QR is mandatory for the entry!<p>

          <p><b>Harin Raam A | Amay Mahajan<b></p>
          <p>Entrepreneurship Cell IIT Madras</p>
          <p>+91 9345038847 | +91 9818997179<p>
        `,
      });

      sheet.getRange(row, 5).setValue("YES"); // QR_SENT
    }
  }
}

/********************************
 * SCANNER WEB APP
 ********************************/
function doGet() {
  return HtmlService.createHtmlOutput(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>U2S QR Scanner</title>
        <script src="https://unpkg.com/html5-qrcode"></script>
        <style>
          body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #000;
            color: #fff;
            text-align: center;
          }
          #result {
            font-size: 26px;
            padding: 15px;
          }
          .ok { background: #2ecc71; }
          .bad { background: #e74c3c; }
        </style>
      </head>

      <body>
        <div id="reader" style="width:100vw;"></div>
        <div id="result">SCAN QR</div>

        <script>
          let scanner;
          let locked = false;

          function startScanner() {
            scanner = new Html5Qrcode("reader");
            scanner.start(
              { facingMode: "environment" },
              { fps: 10, qrbox: 250 },
              onScanSuccess
            );
          }

          function onScanSuccess(text) {
            if (locked) return;
            locked = true;

            scanner.stop();
            document.getElementById("result").innerText = "CHECKING...";

            google.script.run
              .withSuccessHandler(function(res) {
                const r = document.getElementById("result");

                if (res === "VALID") {
                  r.innerText = " ALLOWED";
                  r.className = "ok";
                } else if (res === "USED") {
                  r.innerText = "L USED";
                  r.className = "bad";
                } else {
                  r.innerText = "L INVALID";
                  r.className = "bad";
                }

                setTimeout(() => {
                  r.innerText = "SCAN QR";
                  r.className = "";
                  locked = false;
                  startScanner();
                }, 2000);
              })
              .withFailureHandler(function(err) {
                document.getElementById("result").innerText =
                  "L ERROR: " + err.message;
                locked = false;
                startScanner();
              })
              .verifyEmail(text);
          }

          startScanner();
        </script>
      </body>
    </html>
  `);
}

/********************************
 * BACKEND VERIFICATION
 ********************************/
function verifyEmail(email) {
  const sheet = SpreadsheetApp.getActiveSheet();
  const lastRow = sheet.getLastRow();

  for (let row = 2; row <= lastRow; row++) {
    const storedEmail = sheet.getRange(row, 4).getValue(); // D: Email
    const used = sheet.getRange(row, 6).getValue();        // F: USED

    if (storedEmail === email) {
      if (used === "YES") return "USED";
      sheet.getRange(row, 6).setValue("YES");
      return "VALID";
    }
  }
  return "INVALID";
}
