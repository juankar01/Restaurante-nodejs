import { Mesa } from "./mesa.js";
import { Producto } from "./producto.js";
import { Hamburguesa, Pizza, Gaseosa, Jugo, PapasFritas, Nuggets } from "./herencia.js";


export class SistemaPedidos {
  #mesas;
  #menu;
  #colaPreparacion;

  constructor() {
    this.#mesas = [1, 2, 3, 4].map(n => new Mesa(n));
    this.#menu = [
    new Hamburguesa("Hamburguesa Doble", 25000, 10, ["Carne", "Queso", "Tocino"], 800, "Grande"),
    new Pizza("Pizza Margarita", 30000, 15, ["Queso", "Tomate"], 900, "Mediana"),
    new Gaseosa("Coca-Cola", 5000, "Mediano"),
    new Jugo("Jugo de Naranja", 7000, "Grande"),
    new PapasFritas(10000, true),
    new Nuggets(12000, true)
  ];
    this.#colaPreparacion = [];
  }

  hacerPedido(numeroMesa, indiceProducto, cantidad) {
    const mesa = this.#validarMesa(numeroMesa);
    const prod = this.#buscarProducto(indiceProducto);
    if (!prod) throw new Error("Producto no encontrado.");
    if (!Number.isFinite(cantidad) || cantidad <= 0 || !Number.isInteger(Number(cantidad))) {
      throw new Error("Cantidad inválida.");
    }

    const tiempoTotalMin = prod.tiempoPreparacion * cantidad;
    const pedido = {
      nombre: prod.nombre,
      precio: prod.precio,
      cantidad: Number(cantidad),
      tiempoPreparacion: prod.tiempoPreparacion,
      estado: "En cola",
      llegadaMs: Date.now(),
    };

    mesa.agregarPedido(pedido);
    this.#actualizarColaPedidos(numeroMesa, pedido, tiempoTotalMin);

    const esperaAcumuladaMin = this.#calcularTiempoEsperaTotal();
    return {
      resumen: `${cantidad} x ${prod.nombre} para Mesa ${numeroMesa}`,
      tiempoEstimadoMin: esperaAcumuladaMin
    };
  }

  verEstadoPreparacion() {
    return this.#mesas.map((mesa, idx) => {
      const pedidos = mesa.listarPedidos();
      if (pedidos.length === 0) {
        return { mesa: idx + 1, estado: mesa.estadoMesa, pedidos: [] };
      }
      const pedidosDetallados = pedidos.map(p => ({
        nombre: p.nombre,
        cantidad: p.cantidad,
        estado: p.estado,
        tiempoPedidoMin: p.tiempoPreparacion * p.cantidad
      }));
      const totalMin = pedidosDetallados.reduce((acc, p) => acc + p.tiempoPedidoMin, 0);
      return { mesa: idx + 1, estado: mesa.estadoMesa, totalMin, pedidos: pedidosDetallados };
    });
  }

  pagarCuenta(numeroMesa) {
    const mesa = this.#validarMesa(numeroMesa);
    const pedidos = mesa.listarPedidos();
    if (pedidos.length === 0) {
      return { puedePagar: false, mensaje: "No hay cuenta pendiente en esta mesa." };
    }
    const total = pedidos.reduce((acc, p) => acc + (p.precio * p.cantidad), 0);
    return { puedePagar: true, detalle: pedidos, total };
  }

  confirmarPago(numeroMesa) {
    const mesa = this.#validarMesa(numeroMesa);
    mesa.limpiarPedidos();
    this.#colaPreparacion = this.#colaPreparacion.filter(c => c.mesa !== Number(numeroMesa));
    return true;
  }

  administrarMenu(opcion, payload) {
    switch (opcion) {
      case "listar":
        return this.#menu.map((p, i) => ({ idx: i + 1, nombre: p.nombre, precio: p.precio, tiempo: p.tiempoPreparacion }));
      case "agregar":
        this.#menu.push(new Producto(payload.nombre, payload.precio, payload.tiempo));
        return true;
      case "modificar":
        const p = this.#buscarProducto(payload.indice);
        if (payload.precio) p.precio = payload.precio;
        if (payload.tiempo) p.tiempoPreparacion = payload.tiempo;
        return true;
      case "eliminar":
        this.#menu.splice(payload.indice - 1, 1);
        return true;
      default:
        throw new Error("Opción inválida.");
    }
  }

  obtenerMenu() {
    return this.#menu.map((p, i) => ({ idx: i + 1, nombre: p.nombre, precio: p.precio, tiempo: p.tiempoPreparacion }));
  }

  // Métodos privados
  #validarMesa(numero) {
    const n = Number(numero);
    if (!Number.isInteger(n) || n < 1 || n > this.#mesas.length) {
      throw new Error("La mesa no existe.");
    }
    return this.#mesas[n - 1];
  }

  #buscarProducto(indice1Based) {
    const idx = Number(indice1Based) - 1;
    if (idx < 0 || idx >= this.#menu.length) return null;
    return this.#menu[idx];
  }

  #calcularTiempoEsperaTotal() {
    return this.#colaPreparacion.reduce((acc, p) => acc + p.tiempoTotalMin, 0);
  }

  #actualizarColaPedidos(mesaNum, pedido, tiempoTotalMin) {
    this.#colaPreparacion.push({ mesa: Number(mesaNum), nombre: pedido.nombre, cantidad: pedido.cantidad, tiempoTotalMin, llegadaMs: pedido.llegadaMs });
    this.#colaPreparacion.sort((a, b) => a.llegadaMs - b.llegadaMs);
  }
}