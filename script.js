const textarea = document.querySelector("textarea");
const contador = document.getElementById("contador");

textarea.addEventListener("input", () => {
    // Cuenta todos los caracteres, incluidos los espacios
    contador.textContent = textarea.value.length;
});