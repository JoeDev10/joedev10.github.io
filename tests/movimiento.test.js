/* Pruebas de lo que se mueve. La más importante: con los efectos de
   animación de Windows apagados (el navegador lo informa como "menos
   movimiento") la cinta, la red del hero y la demo de la noche tienen que
   seguir andando. Ese fue el bug: quedaban quietas. */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const html = readFileSync(resolve("app/index.html"), "utf8");
const cuerpo = new DOMParser().parseFromString(html, "text/html").body.innerHTML;

let observados;

function prepararNavegador({ menosMovimiento }) {
  vi.resetModules();
  document.body.innerHTML = cuerpo;
  observados = [];
  window.matchMedia = (q) => ({
    matches: q.includes("prefers-reduced-motion") ? menosMovimiento : false,
    media: q, addEventListener() {}, removeEventListener() {},
  });
  // Todo lo observado "entra en pantalla" en el acto.
  window.IntersectionObserver = class {
    constructor(cb) { this.cb = cb; }
    observe(el) { observados.push(el); this.cb([{ isIntersecting: true, target: el }], this); }
    unobserve() {}
    disconnect() {}
  };
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "setInterval", "requestAnimationFrame", "cancelAnimationFrame", "performance"] });
});
afterEach(() => vi.useRealTimers());

describe.each([
  ["con animaciones normales", false],
  ["con los efectos de Windows apagados", true],
])("%s", (_nombre, menosMovimiento) => {
  beforeEach(() => prepararNavegador({ menosMovimiento }));

  it("la cinta se desplaza", async () => {
    const { initCinta } = await import("../app/src/motion/movimiento.js");
    const track = document.getElementById("bandTrack");
    Object.defineProperty(track, "scrollWidth", { configurable: true, get: () => 4000 });
    initCinta();
    vi.advanceTimersByTime(100);
    const antes = track.style.transform;
    vi.advanceTimersByTime(1000);
    expect(track.style.transform).not.toBe(antes);
    expect(track.style.transform).toMatch(/translate3d\(-\d/);
  });

  it("la red del hero se prepara para cargar", async () => {
    const { initRedHero } = await import("../app/src/motion/movimiento.js");
    initRedHero();
    expect(observados).toContain(document.getElementById("net"));
  });

  it("la demo de la noche avanza paso por paso", async () => {
    const { initLineaNoche } = await import("../app/src/features/hero-demo.js");
    initLineaNoche();
    const encendidos = () => document.querySelectorAll("#night .tstep.on").length;
    vi.advanceTimersByTime(200);
    const alPrincipio = encendidos();
    vi.advanceTimersByTime(6900);
    expect(alPrincipio).toBeLessThan(5);
    expect(encendidos()).toBe(5);
  });
});

describe("celular del hero", () => {
  beforeEach(() => prepararNavegador({ menosMovimiento: false }));

  it("los mensajes llevan hora, y los del paciente las tildes", async () => {
    const { initHeroPhone } = await import("../app/src/features/hero-demo.js");
    initHeroPhone();
    vi.advanceTimersByTime(600);
    const primero = document.querySelector("#heroChat .pm.user");
    expect(primero.textContent).toMatch(/turno el jueves/);
    expect(primero.querySelector(".pm-t").textContent).toBe("23:40");
    expect(primero.querySelector(".pm-t svg")).not.toBeNull();
  });

  it("ofrece tres horarios y al elegir uno lo confirma", async () => {
    const { initHeroPhone } = await import("../app/src/features/hero-demo.js");
    initHeroPhone();
    vi.advanceTimersByTime(2500);
    const horarios = [...document.querySelectorAll("#heroChat .slot")];
    expect(horarios.map((b) => b.textContent)).toEqual(["10:00", "11:30", "16:00"]);
    horarios[2].click();
    vi.advanceTimersByTime(2500);
    const bot = [...document.querySelectorAll("#heroChat .pm.bot")].pop();
    expect(bot.textContent).toMatch(/jueves a las 16:00/);
    expect(bot.querySelector(".pm-t")).not.toBeNull();
  });
});
