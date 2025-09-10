import * as libreria from "./libreria.js";

libreria.configurarLocalStorage();

botoRegistrar.addEventListener("click", libreria.registrarContacto);

logicaBotonMostrar.addEventListener("click", libreria.logicaBotonMostrar);

inputFiltro.addEventListener("click", libreria.filtrarContactos);

tablaDatos.addEventListener("click", libreria.delegarEventosTabla);