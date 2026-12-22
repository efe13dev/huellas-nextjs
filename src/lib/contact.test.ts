import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { ASUNTOS, LIMITS, overLimit, parseContact } from "./contact";

const validBody = {
  nombre: "  Ana García  ",
  email: " ana@example.com ",
  asunto: Object.keys(ASUNTOS)[0],
  mensaje: "  Hola, quiero información.  ",
};

describe("parseContact", () => {
  test("acepta un cuerpo válido y recorta espacios", () => {
    const parsed = parseContact(validBody);

    assert.ok(parsed !== null);
    assert.equal(parsed.nombre, "Ana García");
    assert.equal(parsed.email, "ana@example.com");
    assert.equal(parsed.mensaje, "Hola, quiero información.");
  });

  test("rechaza null y no-objetos", () => {
    assert.equal(parseContact(null), null);
    assert.equal(parseContact("texto"), null);
    assert.equal(parseContact(42), null);
  });

  test("rechaza campo ausente", () => {
    const sinMensaje: Record<string, unknown> = { ...validBody };

    delete sinMensaje.mensaje;
    assert.equal(parseContact(sinMensaje), null);
  });

  test("rechaza campo en blanco", () => {
    assert.equal(parseContact({ ...validBody, nombre: "   " }), null);
  });

  test("rechaza emails inválidos", () => {
    assert.equal(parseContact({ ...validBody, email: "a@b" }), null);
    assert.equal(parseContact({ ...validBody, email: "x <a@b.com>" }), null);
  });

  test("rechaza mensaje demasiado largo", () => {
    assert.equal(parseContact({ ...validBody, mensaje: "x".repeat(LIMITS.mensaje + 1) }), null);
  });

  test("rechaza asunto desconocido, incluido 'constructor'", () => {
    assert.equal(parseContact({ ...validBody, asunto: "otra cosa" }), null);
    assert.equal(parseContact({ ...validBody, asunto: "constructor" }), null);
  });

  test("rechaza nombre con salto de línea", () => {
    assert.equal(parseContact({ ...validBody, nombre: "Ana\nGarcía" }), null);
  });
});

describe("overLimit", () => {
  const WINDOW = 10 * 60 * 1000;

  test("permite 5 y bloquea la sexta", () => {
    const now = 1_000_000;

    for (let i = 0; i < 5; i++) {
      assert.equal(overLimit("ip-a", now + i), false);
    }

    assert.equal(overLimit("ip-a", now + 5), true);
  });

  test("vuelve a permitir pasada la ventana", () => {
    const now = 2_000_000;

    for (let i = 0; i < 5; i++) {
      overLimit("ip-b", now + i);
    }

    assert.equal(overLimit("ip-b", now + WINDOW + 1), false);
  });

  test("ips distintas son independientes", () => {
    const now = 3_000_000;

    for (let i = 0; i < 5; i++) {
      overLimit("ip-c", now + i);
    }

    assert.equal(overLimit("ip-c", now + 5), true);
    assert.equal(overLimit("ip-d", now + 5), false);
  });
});
