export class Mesa {
  #numero;
  #pedidos;
  #ocupada;

  constructor(numero) {
    this.#numero = numero;
    this.#pedidos = [];
    this.#ocupada = false;
  }

  get totalCuenta() {
    return this.#pedidos.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
  }

  get estadoMesa() {
    if (this.#pedidos.length === 0) return "Libre";
    const todosListos = this.#pedidos.every(p => p.estado === "Listo");
    return todosListos ? "Listo para pagar" : "Ocupada";
  }

  get cantidadPedidos() {
    return this.#pedidos.length;
  }

  agregarPedido(pedido) {
    this.#pedidos.push(pedido);
    this.#ocupada = true;
  }

  listarPedidos() {
    return this.#pedidos.map(p => ({ ...p }));
  }

  limpiarPedidos() {
    this.#pedidos = [];
    this.#ocupada = false;
  }
}