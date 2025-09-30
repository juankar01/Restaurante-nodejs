import { Producto } from "./producto.js";

// Clases intermedias
export class Comida extends Producto {
  #ingredientes;
  #calorias;

  constructor(nombre, precio, tiempoPreparacion, ingredientes, calorias) {
    super(nombre, precio, tiempoPreparacion);
    this.#ingredientes = ingredientes;
    this.#calorias = calorias;
  }

  get ingredientes() { return this.#ingredientes; }
  get calorias() { return this.#calorias; }
}

// Hamburguesa
export class Hamburguesa extends Comida {
  #tamaño;

  constructor(nombre, precio, tiempoPreparacion, ingredientes, calorias, tamaño) {
    super(nombre, precio, tiempoPreparacion, ingredientes, calorias);
    this.#tamaño = tamaño;
  }

  calcularTiempoTotal(cantidad) {
    let tiempo = super.calcularTiempoTotal(cantidad);
    tiempo += this.ingredientes.length * 0.5; // 30 seg por ingrediente
    if (this.#tamaño === "Grande") tiempo += 2;
    return tiempo;
  }

  mostrarDetalle() {
    return `${super.mostrarDetalle()}, Ingredientes: ${this.ingredientes.join(", ")}, Tamaño: ${this.#tamaño}`;
  }
}

// Pizza
export class Pizza extends Comida {
  constructor(nombre, precio, tiempoPreparacion, ingredientes, calorias, tamaño = "Grande") {
    super(nombre, precio, tiempoPreparacion, ingredientes, calorias);
    this.tamaño = tamaño;
  }

  mostrarDetalle() {
    return `${super.mostrarDetalle()}, Ingredientes: ${this.ingredientes.join(", ")}, Tamaño: ${this.tamaño}`;
  }
}

// Bebida
export class Bebida extends Producto {
  #tamaño;
  #temperatura;

  constructor(nombre, precio, tiempoPreparacion, tamaño = "Mediano", temperatura = "Fría") {
    super(nombre, precio, tiempoPreparacion);
    this.#tamaño = tamaño;
    this.#temperatura = temperatura;
  }

  calcularTiempoTotal(cantidad) {
    let tiempo = super.calcularTiempoTotal(cantidad) / 2;
    if (tiempo < 1) tiempo = 1;
    if (this.#temperatura === "Caliente") tiempo += 2;
    return tiempo;
  }

  mostrarDetalle() {
    return `${super.mostrarDetalle()} | Tamaño: ${this.#tamaño} | Temp: ${this.#temperatura}`;
  }
}

export class Gaseosa extends Bebida {
  constructor(nombre, precio, tamaño = "Mediano") {
    super(nombre, precio, 2, tamaño, "Fría");
  }
}

export class Jugo extends Bebida {
  constructor(nombre, precio, tamaño = "Grande") {
    super(nombre, precio, 3, tamaño, "Natural");
  }
}

// Acompañante
export class Acompañante extends Producto {
  #incluyeSalsas;

  constructor(nombre, precio, tiempoPreparacion, incluyeSalsas = false) {
    super(nombre, precio, tiempoPreparacion);
    this.#incluyeSalsas = incluyeSalsas;
  }

  mostrarDetalle() {
    return `${super.mostrarDetalle()} | Salsas: ${this.#incluyeSalsas ? "Sí" : "No"}`;
  }
}

export class PapasFritas extends Acompañante {
  constructor(precio, incluyeSalsas = true) {
    super("Papas Fritas", precio, 5, incluyeSalsas);
  }
}

export class Nuggets extends Acompañante {
  constructor(precio, incluyeSalsas = false) {
    super("Nuggets", precio, 6, incluyeSalsas);
  }
}