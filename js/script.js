import * as libreria from "./libreria.js";


libreria.configurarLocalStorage();


const botonRegistrar = document.getElementById("botonRegistrar");
const botonMostrar = document.getElementById("botonMostrar");
const inputFiltro = document.getElementById("formulario__input");
const tablaDatos = document.getElementById("tablaDatos");


botonRegistrar.addEventListener("click", libreria.registrarContacto);
botonMostrar.addEventListener("click", libreria.logicaBotonMostrar);
inputFiltro.addEventListener("input", libreria.filtrarContactos);
tablaDatos.addEventListener("click", libreria.delegarEventosTabla);
