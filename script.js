// 1. Chips: filtran las ofertas (Pantalla 1)
document.querySelectorAll(".chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("activo"); });
    chip.classList.add("activo");
    var filtro = chip.dataset.filtro;
    document.querySelectorAll("[data-tipo]").forEach(function (card) {
      card.hidden = filtro !== "todas" && card.dataset.tipo !== filtro;
    });
  });
});

// 2. Postular: confirmación visible y bloqueo para no reenviar (Pantalla 1)
document.querySelectorAll("[data-postular]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    btn.disabled = true;
    btn.textContent = "Postulación enviada";
    btn.parentElement.querySelector(".mensaje").textContent = "✓ Enviada. Comprobante N.º 0001";
  });
});

// 3. Requisito faltante: habilita el botón Postular (Pantalla 2)
var check = document.getElementById("cumple");
if (check) {
  check.addEventListener("change", function () {
    var boton = document.getElementById("btn-postular");
    boton.disabled = !check.checked;
    boton.textContent = check.checked ? "Postular" : "Postular (falta 1 requisito)";
  });
}

// 4. Modo simple: tamaño de texto y voz simulada (Pantalla 3)
var tam = 16;
function cambiar(delta) { tam = Math.min(28, Math.max(14, tam + delta)); document.body.style.fontSize = tam + "px"; }
var mas = document.getElementById("mas"), menos = document.getElementById("menos"), voz = document.getElementById("voz");
if (mas) { mas.onclick = function () { cambiar(2); }; menos.onclick = function () { cambiar(-2); }; }
if (voz) { voz.onclick = function () { document.getElementById("aviso-voz").textContent = "Te escucho… (simulación de asistente de voz)"; }; }
