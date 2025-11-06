// Función para validar horario (7:30 AM a 7:30 PM, zona Bogotá)
function validarHorario(horaSeleccionada) {
  const [hora, minutos] = horaSeleccionada.split(":").map(Number);
  const horaDecimal = hora + minutos / 60;
  return horaDecimal >= 7.5 && horaDecimal <= 19.5;
}

const form = document.getElementById("form-cita");
const tabla = document.getElementById("tabla-citas").querySelector("tbody");

// Al enviar el formulario
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;
  const procedimiento = document.getElementById("procedimiento").value;

  // Validar horario de Bogotá
  if (!validarHorario(hora)) {
    alert("⏰ Solo se reciben citas entre 7:30 a.m. y 7:30 p.m. (hora Bogotá).");
    return;
  }

  // Crear fila de cita
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${nombre}</td>
    <td>${fecha}</td>
    <td>${hora}</td>
    <td>${procedimiento}</td>
    <td><button class="eliminar">Eliminar</button></td>
  `;

  // Agregar evento al botón eliminar
  fila.querySelector(".eliminar").addEventListener("click", () => {
    if (confirm("¿Deseas eliminar esta cita?")) {
      fila.remove();
    }
  });

  // Agregar fila a la tabla
  tabla.appendChild(fila);

  // Limpiar formulario
  form.reset();
});
