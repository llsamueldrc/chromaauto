import type { CotizacionGuardada, VehiculoResumen } from "./types";

const CLAVES = {
  cotizaciones: "chromaauto.quotes.v1",
  ultimoVehiculo: "chromaauto.lastVehicle.v1",
} as const;

function disponible() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function leer<T>(clave: string, respaldo: T): T {
  if (!disponible()) return respaldo;
  try {
    const raw = window.localStorage.getItem(clave);
    if (!raw) return respaldo;
    return JSON.parse(raw) as T;
  } catch {
    return respaldo;
  }
}

function escribir<T>(clave: string, valor: T) {
  if (!disponible()) return;
  try {
    window.localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    // Almacenamiento lleno o bloqueado: la app sigue funcionando.
  }
}

export function obtenerCotizaciones(): CotizacionGuardada[] {
  return leer<CotizacionGuardada[]>(CLAVES.cotizaciones, []);
}

export function guardarCotizacion(cotizacion: CotizacionGuardada) {
  const actuales = obtenerCotizaciones().filter(
    (item) => item.id !== cotizacion.id,
  );
  const siguientes = [cotizacion, ...actuales].slice(0, 20);
  escribir(CLAVES.cotizaciones, siguientes);
  return siguientes;
}

export function eliminarCotizacion(id: string) {
  const siguientes = obtenerCotizaciones().filter((item) => item.id !== id);
  escribir(CLAVES.cotizaciones, siguientes);
  return siguientes;
}

export function guardarUltimoVehiculo(vehiculo: VehiculoResumen) {
  escribir(CLAVES.ultimoVehiculo, vehiculo);
}

export function obtenerUltimoVehiculo(): VehiculoResumen | null {
  return leer<VehiculoResumen | null>(CLAVES.ultimoVehiculo, null);
}
