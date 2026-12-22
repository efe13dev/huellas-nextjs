import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { describeAnimal, paperFor, parsePhotos, posterSize, sizedImage } from "./utils";

describe("sizedImage", () => {
  test("cloudinary inserta transformación tras /image/upload/", () => {
    const url = "https://res.cloudinary.com/demo/image/upload/v123/perro.jpg";

    assert.equal(
      sizedImage(url, 300),
      "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,c_limit,w_300/v123/perro.jpg",
    );
  });

  test("unsplash reemplaza w conservando h", () => {
    const url = "https://images.unsplash.com/foto?w=1600&h=900&q=80";

    assert.equal(sizedImage(url, 480), "https://images.unsplash.com/foto?w=480&q=80");
  });

  test("unsplash reemplaza w sin h", () => {
    const url = "https://images.unsplash.com/foto?w=2000&q=80";

    assert.equal(sizedImage(url, 480), "https://images.unsplash.com/foto?w=480&q=80");
  });

  test("host desconocido queda intacto", () => {
    const url = "https://ejemplo.com/foto.jpg?w=100";

    assert.equal(sizedImage(url, 300), url);
  });

  test("ruta local queda intacta", () => {
    assert.equal(sizedImage("/card-image.jpg", 300), "/card-image.jpg");
  });
});

describe("parsePhotos", () => {
  test("JSON válido devuelve el array", () => {
    assert.deepEqual(parsePhotos('["a.jpg","b.jpg"]'), ["a.jpg", "b.jpg"]);
  });

  test("cadena vacía devuelve []", () => {
    assert.deepEqual(parsePhotos(""), []);
  });

  test("JSON malformado devuelve []", () => {
    assert.deepEqual(parsePhotos("{no json"), []);
  });

  test("JSON que no es array devuelve []", () => {
    assert.deepEqual(parsePhotos('{"foto":"a.jpg"}'), []);
    assert.deepEqual(parsePhotos('"a.jpg"'), []);
    assert.deepEqual(parsePhotos("42"), []);
  });
});

describe("carteles", () => {
  test("describeAnimal concuerda en género", () => {
    assert.equal(
      describeAnimal({ type: "cat", genre: "female", age: "young", size: "small" }),
      "Gata adulta joven, pequeña",
    );
    assert.equal(
      describeAnimal({ type: "dog", genre: "male", age: "puppy", size: "big" }),
      "Perro cachorro, grande",
    );
    assert.equal(
      describeAnimal({ type: "rabbit", genre: "female", age: "adult", size: "small" }),
      "Animal adulto, pequeño",
    );
  });

  test("paperFor da siempre el mismo color, también con ids raros", () => {
    assert.equal(paperFor("abc"), paperFor("abc"));
    assert.match(paperFor(""), /--paper/);
    assert.match(paperFor("ñandú-7"), /--paper/);
  });

  test("posterSize limita los nombres cortos y encoge los largos", () => {
    assert.equal(posterSize("Bo"), "48.0cqw");
    assert.equal(posterSize("Princesa Leia"), "14.6cqw");
  });
});
