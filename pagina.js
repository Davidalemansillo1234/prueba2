function validarAcceso() {
//Capturamos los valores de los inputs
    const user = document.getElementById('usuario').value;
    const pass = document.getElementById('password').value;
    const mensaje = document.getElementById('mensaje-error');

//Definimos los requerimientos (valores correctos)
const usuarioCorrecto = "admin";
const passwordCorrecto = "1234";
const usuarioCorrecto1 = "admin2";
const passwordCorrecto1 = "12345";

//Comparacion logica
if(user === usuarioCorrecto && pass === passwordCorrecto) {
//si es correcto, ocultamos el login y mostramos la bienvenida
    window.location.href="Home.html";
}
else if (user === usuarioCorrecto1 && pass === passwordCorrecto1) {
    window.location.href="Home.html";
}
 else {
    mensaje.innerText = "usuario o contraseña incorrectos. Intenta de nuevo";
}
}