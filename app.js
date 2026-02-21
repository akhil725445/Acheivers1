const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const filePreview = document.getElementById("filePreview");
const fileName = document.getElementById("fileName");
const fileSize = document.getElementById("fileSize");
const generateBtn = document.getElementById("generateBtn");
const uploadMessage = document.getElementById("uploadMessage");
const scrollToUpload = document.getElementById("scrollToUpload");

let selectedFile = null;

if (window.pdfjsLib?.GlobalWorkerOptions) {
  window.pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.2.67/pdf.worker.min.js";
}

scrollToUpload?.addEventListener("click", () => {
  document.getElementById("uploadSection").scrollIntoView({ behavior: "smooth" });
});

const showMessage = (message, isError = false) => {
  uploadMessage.textContent = message;
  uploadMessage.style.color = isError ? "#c2410c" : "#5a4a3e";
};

const updatePreview = (file) => {
  fileName.textContent = file.name;
  fileSize.textContent = `${(file.size / 1024).toFixed(1)} KB`;
  filePreview.classList.add("active");
  generateBtn.disabled = false;
  showMessage("PDF ready! Click Generate Story to continue.");
};

const handleFile = (file) => {
  if (!file) {
    return;
  }
  if (file.type !== "application/pdf") {
    showMessage("Please upload a valid PDF file.", true);
    generateBtn.disabled = true;
    return;
  }
  if (file.size > 10 * 1024 * 1024) {
    showMessage("File is too large. Please upload a PDF under 10 MB.", true);
    generateBtn.disabled = true;
    return;
  }
  selectedFile = file;
  updatePreview(file);
};

dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("dragover");
  handleFile(event.dataTransfer.files[0]);
});

fileInput.addEventListener("change", (event) => {
  handleFile(event.target.files[0]);
});

generateBtn.addEventListener("click", async () => {
  if (!selectedFile) {
    showMessage("Upload a PDF first.", true);
    return;
  }

  showMessage("Extracting text from your PDF...");
  generateBtn.disabled = true;

  const arrayBuffer = await selectedFile.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  let fullText = "";
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const strings = content.items.map((item) => item.str);
    fullText += `${strings.join(" ")}\n`;
  }

  sessionStorage.setItem("achievers-notes", fullText.trim());
  sessionStorage.setItem("achievers-file", selectedFile.name);
  window.location.href = "story.html";
});
