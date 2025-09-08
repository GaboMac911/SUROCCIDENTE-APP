function mostrarSeccion(id) {
  // ocultar todas las secciones
  const secciones = document.querySelectorAll('.seccion');
  secciones.forEach(sec => sec.classList.remove('activa'));

  // mostrar la seleccionada
  document.getElementById(id).classList.add('activa');
}

// Mostrar INICIO por defecto
document.addEventListener("DOMContentLoaded", () => {
  mostrarSeccion("inicio");
});
