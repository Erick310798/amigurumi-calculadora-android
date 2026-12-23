// Pruebas del script real de la app. Se ejecutan con: node --test pruebas/calculadora.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ruta = path.join(__dirname, "../app/src/main/assets/script.js");
const codigo = fs.readFileSync(ruta, "utf8");

// Carga la app con una página simulada, sin necesidad de un navegador
function abrirApp() {
  const elementos = {};
  const crear = () => ({ style: {}, value: "", appendChild() {}, addEventListener() {}, querySelector: crear });
  const contexto = vm.createContext({
    localStorage: { getItem: () => null, setItem() {} },
    document: {
      getElementById: (id) => (elementos[id] ??= crear()),
      createElement: crear,
      addEventListener() {}
    }
  });
  vm.runInContext(codigo, contexto);
  return { ejecutar: (js) => vm.runInContext(js, contexto), elementos };
}

function calcular(datos) {
  const app = abrirApp();
  app.ejecutar(`Object.assign(state, ${JSON.stringify(datos)}); updateTotals();`);
  return { ...app.ejecutar("compute()"), mostrado: app.elementos.priceOut.textContent };
}

const material = (unitCost, qty) => ({ unitCost, qty });
const casi = (real, esperado) => assert.ok(Math.abs(real - esperado) < 1e-9, `${real} no es ${esperado}`);

test("sin datos el precio es 0.00", () => {
  const r = calcular({});
  assert.equal(r.price, 0);
  assert.equal(r.mostrado, "$0.00");
});

test("suma materiales, mano de obra, gastos indirectos y ganancia", () => {
  const r = calcular({
    hours: "6", rate: "4", cif: 10, margin: 30,
    materials: [material("3.5", "2"), material("0.25", "2"), material("2", "1")]
  });
  casi(r.materialsTotal, 9.5);
  casi(r.laborTotal, 24);
  casi(r.cifAmount, 3.35);
  casi(r.marginAmount, 11.055);
  casi(r.price, 47.905);
});

test("con 0 % de gastos y ganancia el precio es el costo directo", () => {
  const r = calcular({ hours: "2.5", rate: "4", cif: 0, margin: 0, materials: [] });
  casi(r.price, 10);
  assert.equal(r.mostrado, "$10.00");
});

test("un material sin cantidad no suma", () => {
  casi(calcular({ materials: [material("5", "")] }).price, 0);
});

test("los campos aceptan coma o punto y descartan letras", () => {
  const { ejecutar } = abrirApp();
  const limpiar = (v) => ejecutar(`limpiarDecimal({ value: ${JSON.stringify(v)} })`);
  assert.equal(limpiar("1,50"), "1.50");
  assert.equal(limpiar("1.2.3"), "1.23");
  assert.equal(limpiar("a4b"), "4");
});

test("el botón Atrás puede volver al inicio con showScreen", () => {
  const { ejecutar, elementos } = abrirApp();
  ejecutar('showScreen("app-view")');
  assert.equal(elementos["start-screen"].style.display, "none");
  ejecutar('showScreen("start-screen")');
  assert.equal(elementos["start-screen"].style.display, "flex");
  assert.equal(elementos["app-view"].style.display, "none");
});
