import * as libreria from "./libreria.js";

libreria.configurarLocalStorage();

botonRegistrar.addEventListener("click", libreria.registrarContacto);
botonMostrar.addEventListener("click", libreria.logicaBotonMostrar);
inputFiltro.addEventListener("input", libreria.filtrarContactos);
tablaDatos.addEventListener("click", libreria.delegarEventosTabla);
