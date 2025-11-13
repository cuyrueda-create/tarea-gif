// Programa para convertir centímetros a metros

// 1️ Selecciono los elementos del HTML
const btnMedida = document.getElementById("btnMedida");
const medidaCm = document.getElementById("medidaCm");
const resultadoMedida = document.getElementById("resultadoMedida");

// 2️ Agrego un evento al botón para cuando se hace clic
btnMedida.addEventListener("click", function() {

  // 3️ Tomo el valor que escribió el usuario y lo paso a número
  let centimetros = parseFloat(medidaCm.value);

  // 4️ Reviso si el usuario escribió algo que no sea un número
  if (isNaN(centimetros)) {
    resultadoMedida.textContent = "Por favor, escribe un número válido";
    return; // si no es número, salgo del evento
  }

  // 5️ Hago la conversión de centímetros a metros
  // Sé que 1 metro = 100 centímetros
  let metros = centimetros / 100;

  // 6️⃣ Muestro el resultado con dos decimales
  resultadoMedida.textContent = metros.toFixed(2) + " m";
});
