const pdfInput = document.getElementById("pdfInput");
const pdfText = document.getElementById("pdfText");
const copyBtn = document.getElementById("copyBtn");
const docBtn = document.getElementById("docBtn");

pdfInput.addEventListener("change", async () => {
  const file = pdfInput.files[0];
  const reader = new FileReader();

  reader.onload = async function () {
    const typedarray = new Uint8Array(this.result);
    const pdf = await pdfjsLib.getDocument(typedarray).promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      content.items.forEach(item => {
        text += item.str + " ";
      });
    }

    pdfText.value = text;
  };

  reader.readAsArrayBuffer(file);
});

copyBtn.onclick = () => {
  pdfText.select();
  document.execCommand("copy");
  alert("Texto copiado");
};

docBtn.onclick = () => {
  const blob = new Blob(
    [`<html><body>${pdfText.value}</body></html>`],
    { type: "application/msword" }
  );

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "edtid.doc";
  link.click();
};