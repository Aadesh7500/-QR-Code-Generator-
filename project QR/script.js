function generateQRCode() {
  const qrContainer = document.getElementById("qrcode");
  const text = document.getElementById("text").value;

  // Clear previous QR code
  qrContainer.innerHTML = "";

  if (text.trim() === "") {
    alert("Please enter some text or a URL.");
    return;
  }

  // Generate new QR code
  new QRCode(qrContainer, {
    text: text,
    width: 200,
    height: 200,
    colorDark: "#000000",
    colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
}