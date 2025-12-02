import cipher from "./cipher.js";

document.getElementById("encodeBtn").addEventListener("click", () => {
  const text = document.getElementById("inputText").value;
  const offset = document.getElementById("offset").value;
  document.getElementById("result").value = cipher.encode(offset, text);
});

document.getElementById("decodeBtn").addEventListener("click", () => {
  const text = document.getElementById("inputText").value;
  const offset = document.getElementById("offset").value;
  document.getElementById("result").value = cipher.decode(offset, text);
});
