// 1. Botón para cambiar el tono de colores de la página
document.getElementById("botonPaleta").addEventListener("click", function () {
  document.body.classList.toggle("modo-oliva");
});

// 2. Botón para mostrar mensajes de reflexión sobre el cuidado de los espacios escolares
const notasCuidado = [
  "Mantener limpias las mesas y bancas del plantel refleja el respeto que tenemos por nuestra propia comunidad.",
  "Cada lata de aluminio recolectada contribuye a construir áreas más cómodas y duraderas para todos.",
  "Cuidar los espacios compartidos permite que las próximas generaciones del CBTIS No. 5 también los disfruten."
];
let posNota = 0;

document.getElementById("botonNota").addEventListener("click", function () {
  posNota = (posNota + 1) % notasCuidado.length;
  document.getElementById("textoNota").textContent = notasCuidado[posNota];
});

// 3. Calculadora que suma las latas recolectadas por diferentes grupos
document.getElementById("botonSumar").addEventListener("click", function () {
  const a = parseInt(document.getElementById("cantA").value, 10) || 0;
  const b = parseInt(document.getElementById("cantB").value, 10) || 0;
  const c = parseInt(document.getElementById("cantC").value, 10) || 0;
  document.getElementById("totalSuma").textContent = "Suma actual: " + (a + b + c) + " latas";
});

// 4. Encuesta interactiva sobre el espacio de convivencia preferido
const conteoZonas = {
  "Lectura y estudio": 0,
  "Descanso y charla": 0,
  "Alimentos y juegos": 0
};

document.querySelectorAll(".boton-voto").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const zona = btn.getAttribute("data-zona");
    conteoZonas[zona] += 1;
    document.getElementById("conteoVotos").textContent =
      "Lectura y estudio: " + conteoZonas["Lectura y estudio"] +
      " | Descanso y charla: " + conteoZonas["Descanso y charla"] +
      " | Alimentos y juegos: " + conteoZonas["Alimentos y juegos"];
  });
});

// 5. Contador de personas que consideran importante el proyecto
let totalApoyos = 0;

document.getElementById("botonApoyar").addEventListener("click", function () {
  totalApoyos += 1;
  document.getElementById("textoApoyo").textContent =
    "Personas que consideran importante el proyecto: " + totalApoyos;
});