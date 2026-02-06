const loader = document.getElementById("loader");
const storyCard = document.getElementById("storyCard");
const storyBody = document.getElementById("storyBody");
const downloadBtn = document.getElementById("downloadBtn");
const copyBtn = document.getElementById("copyBtn");
const regenerateBtn = document.getElementById("regenerateBtn");
const startOverBtn = document.getElementById("startOverBtn");

const prompts = [
  "Turn these notes into a creative and easy-to-understand short story while retaining the educational meaning.",
  "Convert the notes into a friendly story that highlights the key ideas and keeps the learning intact.",
  "Rewrite these notes into a storytelling summary that students can easily recall.",
];

const buildStory = (notes, variation) => {
  const summary = notes
    .split(/\s+/)
    .slice(0, 160)
    .join(" ")
    .replace(/\s+/g, " ");

  return `Prompt: ${prompts[variation]}\n\nOnce upon a study session, a curious learner opened their notebook and found a trail of ideas waiting to be explored. ${summary}\n\nAs the learner followed the trail, each key point turned into a helpful guide: definitions became friendly characters, important formulas became tools, and core concepts formed a map. By the end of the journey, the learner could explain the topic simply and confidently, ready for class or exams.`;
};

const loadStory = () => {
  const notes = sessionStorage.getItem("achievers-notes") ||
    "Upload your PDF notes on the home page to see your story here.";
  const variation = Math.floor(Math.random() * prompts.length);
  storyBody.textContent = buildStory(notes, variation);
};

const showStory = () => {
  loader.classList.add("hidden");
  storyCard.classList.remove("hidden");
};

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    loadStory();
    showStory();
  }, 1600);
});

downloadBtn.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();
  const lines = pdf.splitTextToSize(storyBody.textContent, 180);
  pdf.text(lines, 15, 20);
  pdf.save("achievers-story.pdf");
});

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(storyBody.textContent);
  copyBtn.textContent = "Copied!";
  setTimeout(() => {
    copyBtn.textContent = "Copy Text";
  }, 1600);
});

regenerateBtn.addEventListener("click", () => {
  loadStory();
});

startOverBtn.addEventListener("click", () => {
  sessionStorage.removeItem("achievers-notes");
  sessionStorage.removeItem("achievers-file");
  window.location.href = "index.html";
});
