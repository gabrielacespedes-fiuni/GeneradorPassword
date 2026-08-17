//Seleccion de elementos del DOM
const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");
//seleccionar el boton dentro del contenedor
const generarButton = document.querySelector('#container button');
//al hacer el evento click en el boton, se ejecuta la funcion generarPassword
generarButton.addEventListener("click", generarPassword);
//seleccionar opciones de caracteres
const mayusculasCheckbox = document.getElementById("mayusculas");
const minusculasCheckbox = document.getElementById("minusculas");
const numerosCheckbox = document.getElementById("numeros");
const simbolosCheckbox = document.getElementById("simbolos");
//Caracteres
const mayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

//con un bucle seleccionamos aleatoriamente los caracteres de la cadena y los concatenamos en una nueva cadena
function generarPassword() {
  const length = parseInt(lengthInput.value, 10);
  //según lo que elija el usuario se juntaran los caracteres en una sola cadena
  let caracteres = "";
  if (mayusculasCheckbox.checked) caracteres += mayusculas;
  if (minusculasCheckbox.checked) caracteres += minusculas;
  if (numerosCheckbox.checked) caracteres += numeros;
  if (simbolosCheckbox.checked) caracteres += simbolos;
  //mensaje de alerta si no se selecciona ninguna opción
  if (caracteres === "") {
    alert("Selecciona al menos una opción");
    return;
  }
  //generamos la contraseña
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * caracteres.length);
    password += caracteres[randomIndex];
  }
  passwordInput.value = password;
}
