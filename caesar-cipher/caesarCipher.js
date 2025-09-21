function processText() {
  const mode = document.getElementById("mode").value;
  const text = document.getElementById("text").value.toUpperCase();
  let result = "";
  for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char >= 'A' && char <= 'Z') {
      let letterIndex = char.charCodeAt(0) - 65; // A=0, B=1 ... Z=25
      let newIndex;
      if (mode === "encrypt") {
        newIndex = (letterIndex + 3) % 26; // (letter + 3) mod 26
      } else {
        newIndex = (letterIndex - 3 + 26) % 26; // (letter - 3) mod 26
      }
      result += String.fromCharCode(newIndex + 65);
    } else {
      // Keep spaces, punctuation as is
      result += char;
    }
  }
  document.getElementById("output").innerText = 
    `${mode === "encrypt" ? "Encrypted" : "Decrypted"} Text: ${result}`;
}
