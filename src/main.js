// ==========================================
// ARCHIVO: src/main.js
// ==========================================
import "./style.css";
import { estado } from "./estado.js";
import { agregarTarea, toggleTarea, borrarTarea, borrarCompletadas } from "./tareas.js";
import { render } from "./dom.js";

// 1. Pintamos la vista inicial
render();

// 2. Primer evento: botón de modo oscuro
const btnTema = document.querySelector("#btn-tema");

function cambiarTema(e){
  console.log("Tipo de evento:", e.type);
  console.log("Elemento pulsado:", e.target);
  if(document.body.classList.toggle("oscuro")){
    btnTema.textContent="☀️ Modo claro";
  }else{
    btnTema.textContent="🌙 Modo oscuro";

  }
}
document.addEventListener("keydown",(e) =>{
  if(e.key==="Escape"){
    if(document.body.classList.contains("oscuro")){
    document.body.classList.remove("oscuro");
    }
    btnTema.textContent="🌙 Modo oscuro";
  }
});
btnTema.addEventListener("click", cambiarTema);

// 3. Interceptamos el envío del formulario para crear tareas
const form = document.querySelector("#form-tarea");
const input = document.querySelector("#input-tarea");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const texto = input.value.trim();
  if (!texto) {
    document.querySelector("#error-form").textContent="Escribe una tarea antes de añadir.";
    input.focus();
    return;
  } 
  const existe=estado.tareas.some((a)=>{
    return a.texto.toLowerCase()===texto.toLowerCase();
  });
  if (existe){
    document.querySelector("#error-form").textContent="Esa tarea ya está en la lista."; 
    return;
  }
  document.querySelector("#error-form").textContent=""; 

  estado.tareas = agregarTarea(estado.tareas, texto);
  input.value = "";
  input.focus();
  render();
});

// 4. Delegación de eventos sobre la lista para completar y borrar
const lista = document.querySelector("#lista");

lista.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;

  const li = boton.closest("li");
  const id = Number(li.dataset.id);
  const accion = boton.dataset.accion;

  if (accion === "toggle") {
    estado.tareas = toggleTarea(estado.tareas, id);
    render();
  } else if (accion === "borrar") {
    estado.tareas = borrarTarea(estado.tareas, id);
    render();
  }
});

const btnLimpiar=document.querySelector("#btn-limpiar");
btnLimpiar.addEventListener("click", (e)=>{
  estado.tareas=borrarCompletadas(estado.tareas);
  render();

})
