/* Pruebas del HTML de la página: que estén las secciones, que las tarjetas
   de servicios sean las que tienen que ser, que los links de WhatsApp vayan
   al número correcto y que los datos para Google no se rompan. */
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect, beforeAll } from "vitest";

const html = readFileSync(resolve("app/index.html"), "utf8");
let doc;

beforeAll(() => {
  doc = new DOMParser().parseFromString(html, "text/html");
});

const tarjetas = () => [...doc.querySelectorAll(".bento .tile")];
const titulo = (t) => t.querySelector("h3").textContent.replace(/\s+/g, " ").trim();

describe("secciones", () => {
  it.each(["servicios", "noche", "demos", "como", "precios", "faq", "contacto"])(
    "existe #%s", (id) => expect(doc.getElementById(id)).not.toBeNull()
  );

  it("los links internos apuntan a algo que existe", () => {
    const rotos = [...doc.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute("href").slice(1))
      .filter((id) => id && !doc.getElementById(id));
    expect(rotos).toEqual([]);
  });

  it("todas las imágenes tienen alt", () => {
    const sinAlt = [...doc.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt"));
    expect(sinAlt).toHaveLength(0);
  });

  it("el pie tiene el link a la política de privacidad", () => {
    expect(doc.querySelector('.footer a[href="/privacidad/"]')).not.toBeNull();
  });
});

describe("tarjetas de servicios", () => {
  it("son siete, en este orden", () => {
    expect(tarjetas().map(titulo)).toEqual([
      "Agente de WhatsApp con IA, 24 horas",
      "Turnos automáticos",
      "Recordatorios y seguimiento",
      "Pedidos y cobros",
      "Catálogo o tienda con panel propio",
      "Tu página web, conectada al agente",
      "Seguimiento de pedidos para tus clientes",
    ]);
  });

  it("Tinta Fundida, Lubit y AMG Frío figuran como clientes, no como demos", () => {
    const seccion = doc.getElementById("demos");
    expect(seccion.textContent).not.toMatch(/\bdemos?\b/i);
    const etiquetas = [...seccion.querySelectorAll(".work-info span")].map((s) => s.textContent);
    expect(etiquetas).toEqual(["cliente · impresión 3D", "cliente · celulares y turnos", "cliente · refrigeración y climatización"]);
    expect(doc.body.textContent).not.toMatch(/no clientes/i);
  });

  it("no queda ningún link a la demo de stock", () => {
    expect(doc.querySelector('a[href*="demo-stock"]')).toBeNull();
    expect(existsSync(resolve("app/public/demo-stock"))).toBe(false);
    expect(readFileSync(resolve("app/public/sitemap.xml"), "utf8")).not.toMatch(/demo-stock/);
  });

  it("ya no está la de control de stock", () => {
    expect(tarjetas().some((t) => /stock/i.test(t.textContent))).toBe(false);
    expect(doc.querySelector(".v-stock")).toBeNull();
  });

  it("turnos muestra una agenda de verdad: cinco días, tres horarios y el turno nuevo", () => {
    const agenda = doc.querySelector(".v-agenda");
    expect(agenda).not.toBeNull();
    const dias = [...agenda.querySelectorAll(".ag-grid > b")].map((b) => b.textContent);
    expect(dias).toEqual(["Lun14", "Mar15", "Mié16", "Jue17", "Vie18"]);
    expect([...agenda.querySelectorAll(".ag-grid > em")].map((e) => e.textContent))
      .toEqual(["10:00", "11:30", "16:00"]);
    // 1 esquina + 5 días × 3 horarios
    expect(agenda.querySelectorAll(".ag-grid > span")).toHaveLength(16);
    expect(agenda.querySelector(".nuevo").textContent).toBe("Martina");
    expect(agenda.querySelector(".v-pill").textContent).toMatch(/jueves 17, 11:30/);
  });

  it("la web conectada muestra el sitio, el botón y la charla con el agente", () => {
    const web = doc.querySelector(".tile-wide .v-web");
    expect(web).not.toBeNull();
    expect(web.querySelector(".vw-boton").textContent).toMatch(/WhatsApp/);
    expect(web.querySelector(".vw-chat .vb.u")).not.toBeNull();
    expect(web.querySelector(".vw-chat .vb.b")).not.toBeNull();
    expect(web.closest(".tile").querySelector(".tile-sub").textContent.length).toBeGreaterThan(30);
  });

  it("las tarjetas no muestran precios ni montos", () => {
    const conPlata = tarjetas().filter((t) => /\$\s?\d|seña/i.test(t.textContent)).map(titulo);
    expect(conPlata).toEqual([]);
  });

  it("el panel muestra servicios y uno que se edita", () => {
    const filas = doc.querySelectorAll(".pn-lista li");
    expect(filas.length).toBe(3);
    const edita = doc.querySelector(".pn-lista .edita");
    expect(edita.querySelector("s").textContent).not.toBe(edita.querySelector("ins").textContent);
  });
});

describe("demo de la noche", () => {
  it("tiene los cinco pasos en orden", () => {
    const pasos = [...doc.querySelectorAll("#night .tstep b")].map((b) => b.textContent);
    expect(pasos).toEqual(["Pide un turno", "La IA ofrece horarios", "Lo agenda", "Te avisa", "Turno tomado"]);
  });
});

describe("WhatsApp", () => {
  const links = () => [...doc.querySelectorAll('a[href*="wa.me"]')];

  it("todos los botones van al número de Joel con un mensaje", () => {
    expect(links().length).toBeGreaterThan(5);
    for (const a of links()) {
      const url = new URL(a.href);
      expect(url.pathname).toBe("/5491144091981");
      expect(url.searchParams.get("text")).toBeTruthy();
    }
  });

  it("se abren en otra pestaña sin exponer la página", () => {
    for (const a of links()) {
      expect(a.target).toBe("_blank");
      expect(a.rel).toMatch(/noopener/);
    }
  });
});

describe("datos para Google", () => {
  const bloques = () => [...doc.querySelectorAll('script[type="application/ld+json"]')]
    .map((s) => JSON.parse(s.textContent));

  it("los JSON-LD se pueden leer", () => {
    expect(bloques().length).toBeGreaterThanOrEqual(2);
  });

  it("las preguntas frecuentes coinciden con las de la página", () => {
    const faq = bloques().find((b) => b["@type"] === "FAQPage");
    const enSchema = faq.mainEntity.map((q) => q.name);
    const enPagina = [...doc.querySelectorAll(".faq-q")].map((b) => b.textContent.trim());
    expect(enSchema).toEqual(enPagina);
  });
});

describe("archivos", () => {
  it("existe el fondo del chat del celular", () => {
    expect(existsSync(resolve("app/public/img/fondo-chat.svg"))).toBe(true);
  });

  it("las imágenes que usa la página existen", () => {
    const faltan = [...doc.querySelectorAll("img[src^='/'], source[srcset^='/']")]
      .map((el) => el.getAttribute("src") || el.getAttribute("srcset"))
      .filter((p) => !existsSync(resolve("app/public" + p)));
    expect(faltan).toEqual([]);
  });
});
