const cipher = {
  encode(offset, string) {
    let result = "";
    offset = Number(offset);

    for (let char of string) {
      let code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) { // Mayúsculas A-Z
        result += String.fromCharCode(((code - 65 + offset) % 26) + 65);
      } 
      else if (code >= 97 && code <= 122) { // Minúsculas a-z
        result += String.fromCharCode(((code - 97 + offset) % 26) + 97);
      }
      else {
        result += char;
      }
    }
    return result;
  },

  decode(offset, string) {
    let result = "";
    offset = Number(offset);

    for (let char of string) {
      let code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        result += String.fromCharCode(((code - 65 - offset + 26) % 26) + 65);
      }
      else if (code >= 97 && code <= 122) {
        result += String.fromCharCode(((code - 97 - offset + 26) % 26) + 97);
      }
      else {
        result += char;
      }
    }
    return result;
  }
};

export default cipher;

