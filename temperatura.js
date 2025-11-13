// Programa para convertir grados Celsius a Fahrenheit

// 1️ Seleccionamos los elementos del HTML que vamos a usar
const btnTemp = document.getElementById('btnTemp');      // Botón para convertir
const gradosC = document.getElementById('gradosC');      // Input donde el usuario escribe los grados
const resultadoTemp = document.getElementById('resultadoTemp');  // Donde se mostrará el resultado

// 2️ Agregamos un evento al botón: cuando se haga clic, se ejecuta la función
btnTemp.addEventListener('click', function() {

  // 3️ Tomamos el valor del input y lo convertimos a número
  let celsius = parseFloat(gradosC.value);

  // 4️ Revisamos si el valor no es un número válido
  if (isNaN(celsius)) {
    resultadoTemp.textContent = "Por favor, escribe un número válido";
    return; // Si no es válido, se detiene la función
  }

  // 5️ Aplicamos la fórmula de conversión: (°C × 9/5) + 32 = °F
  let fahrenheit = (celsius * 9/5) + 32;

  // 6️ Mostramos el resultado con un decimal
  resultadoTemp.textContent = fahrenheit.toFixed(1) + " °F";
});
