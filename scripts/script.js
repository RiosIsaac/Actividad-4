const formulario = document.getElementById('formulario-registro');
 
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
 
  document.querySelectorAll('.error').forEach(function (span) {
    span.textContent = '';
  });
 
  let esValido = true;
 
  //valores ingresados por el usuario
  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const edad = document.getElementById('edad').value.trim();
  const pais = document.getElementById('pais').value;
  const terminos = document.getElementById('terminos').checked;
 

  //mínimo 5 caracteres
  if (nombre.length < 5) {
    document.getElementById('error-nombre').textContent =
      'El nombre debe tener al menos 5 caracteres.';
    esValido = false;
  }
 
  //email formato válido
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    document.getElementById('error-email').textContent =
      'Ingresa un email con un formato válido.';
    esValido = false;
  }
 
  // edad entre 18 y 60
  const edadNumero = Number(edad);
  if (edad === '' || isNaN(edadNumero) || edadNumero < 18 || edadNumero > 60) {
    document.getElementById('error-edad').textContent =
      'La edad debe estar entre 18 y 60 años.';
    esValido = false;
  }
 
  // país seleccionado
  if (pais === '') {
    document.getElementById('error-pais').textContent =
      'Seleccioná un país.';
    esValido = false;
  }
 
  //términos y condiciones aceptados
  if (!terminos) {
    document.getElementById('error-terminos').textContent =
      'Debés aceptar los términos y condiciones.';
    esValido = false;
  }
 
  // redirigimos a la página del Desarrollador B.
  if (esValido) {
    const parametros = new URLSearchParams({
      nombre: nombre,
      email: email,
      edad: edad,
      pais: pais,
      terminos: terminos
    });
 
    window.location.href = 'resultado.html?' + parametros.toString();
  }
});