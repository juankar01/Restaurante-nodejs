import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

import { SistemaPedidos } from "./sistemaPedidos.js";

const rl = readline.createInterface({ input, output });
const sistema = new SistemaPedidos();

async function mainMenu() {
  while (true) {
    console.log("\n=== SISTEMA DE PEDIDOS RESTAURANTE ===");
    console.log("1. Hacer un pedido");
    console.log("2. Ver estado de preparación");
    console.log("3. Pagar la cuenta");
    console.log("4. Modo administrador");
    console.log("5. Salir");

    const opcion = await rl.question("Seleccione una opción: ");
    switch (opcion) {
      case "1":
        const mesa = await rl.question("Número de mesa (1-4): ");
        console.log("\nMENÚ DISPONIBLE:");
        sistema.obtenerMenu().forEach(p => console.log(`${p.idx}. ${p.nombre} - $${p.precio} - ${p.tiempo} min`));
        const prod = await rl.question("Número de producto: ");
        const cant = await rl.question("Cantidad: ");
        try {
          const { resumen, tiempoEstimadoMin } = sistema.hacerPedido(mesa, prod, Number(cant));
          console.log(resumen);
          console.log(`Tiempo estimado: ${tiempoEstimadoMin} min`);
        } catch (e) {
          console.error("Error:", e.message);
        }
        break;

      case "2":
        console.log("\n=== ESTADO DE PEDIDOS ===");
        sistema.verEstadoPreparacion().forEach(m =>
          console.log(`Mesa ${m.mesa}: ${m.estado} | Pedidos: ${m.pedidos.length} | Tiempo total: ${m.totalMin || 0} min`)
        );
        break;

      case "3":
        const mesaPago = await rl.question("Número de mesa a pagar: ");
        const info = sistema.pagarCuenta(mesaPago);
        if (!info.puedePagar) {
          console.log(info.mensaje);
        } else {
          console.log("\nDETALLE DE LA CUENTA:");
          info.detalle.forEach(p => console.log(`${p.cantidad} x ${p.nombre} = $${p.precio * p.cantidad}`));
          console.log(`TOTAL: $${info.total}`);
          const confirmar = await rl.question("Confirmar pago (s/n): ");
          if (confirmar.toLowerCase() === "s") {
            sistema.confirmarPago(mesaPago);
            console.log("Pago realizado. Mesa liberada.");
          }
        }
        break;

      case "4":
        const clave = await rl.question("Clave admin: ");
        if (clave !== "admin") {
          console.log("Acceso denegado.");
          break;
        }

        let salirAdmin = false;
        while (!salirAdmin) {
          console.log("\n=== MODO ADMINISTRADOR ===");
          console.log("1. Listar menú");
          console.log("2. Agregar producto");
          console.log("3. Modificar producto");
          console.log("4. Eliminar producto");
          console.log("5. Salir del modo admin");

          const opAdmin = await rl.question("Seleccione una opción: ");
          try {
            switch (opAdmin) {
              case "1":
                console.log("\nMENÚ ACTUAL:");
                sistema.administrarMenu("listar").forEach(p =>
                  console.log(`${p.idx}. ${p.nombre} - $${p.precio} - ${p.tiempo} min`)
                );
                break;

              case "2":
                const nombreNuevo = await rl.question("Nombre del producto: ");
                const precioNuevo = Number(await rl.question("Precio: "));
                const tiempoNuevo = Number(await rl.question("Tiempo preparación (min): "));
                sistema.administrarMenu("agregar", { nombre: nombreNuevo, precio: precioNuevo, tiempo: tiempoNuevo });
                console.log("✅ Producto agregado.");
                break;

              case "3":
                const idxMod = Number(await rl.question("Número de producto a modificar: "));
                const nuevoPrecio = await rl.question("Nuevo precio (dejar vacío si no cambia): ");
                const nuevoTiempo = await rl.question("Nuevo tiempo (dejar vacío si no cambia): ");
                sistema.administrarMenu("modificar", {
                  indice: idxMod,
                  precio: nuevoPrecio ? Number(nuevoPrecio) : null,
                  tiempo: nuevoTiempo ? Number(nuevoTiempo) : null
                });
                console.log("Producto modificado.");
                break;

              case "4":
                const idxDel = Number(await rl.question("Número de producto a eliminar: "));
                sistema.administrarMenu("eliminar", { indice: idxDel });
                console.log("Producto eliminado.");
                break;

              case "5":
                salirAdmin = true;
                break;

              default:
                console.log("Opción inválida.");
            }
          } catch (e) {
            console.error("Error:", e.message);
          }
        }
        break;

      case "5":
        console.log("Saliendo...");
        rl.close();
        return;

      default:
        console.log("Opción inválida.");
    }
  }
}

mainMenu();