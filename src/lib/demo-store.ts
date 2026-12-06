import { randomUUID } from "node:crypto";
import ordenesDemo from "@data/ordenes-demo.json";
import { DEMO_ADMIN } from "./demo-config";
import { generarCodigoOrden } from "./tracking";
import type {
  EstadoOrden,
  EventoSeguridadAdmin,
  LeadAdmin,
  OrdenAdmin,
  OrdenPublica,
} from "./types";
import type { LeadValidado, OrdenActualizada, OrdenNueva } from "./validation";

interface OrdenSemilla {
  codigo: string;
  placa: string;
  vehiculo: string;
  etapa: number;
  ingreso: string;
  entregaEstimada: string;
  servicios: string[];
  tecnico: string;
}

interface EstadoDemo {
  ordenes: OrdenAdmin[];
  leads: LeadAdmin[];
  eventos: EventoSeguridadAdmin[];
  secuenciaEvento: number;
  rateLimits: Map<string, { ventana: number; contador: number }>;
}

const globalDemo = globalThis as unknown as { chromaDemo?: EstadoDemo };

function fechaHora(): string {
  return new Date().toISOString().slice(0, 16).replace("T", " ");
}

function fechaHoraSegundos(): string {
  return new Date().toISOString().slice(0, 19).replace("T", " ");
}

function haceHoras(horas: number): string {
  return new Date(Date.now() - horas * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 16)
    .replace("T", " ");
}

function crearEstado(): EstadoDemo {
  const ordenes = (ordenesDemo as OrdenSemilla[]).map((orden) => ({
    id: randomUUID(),
    codigo: orden.codigo,
    placa: orden.placa,
    vehiculo: orden.vehiculo,
    etapa: orden.etapa as EstadoOrden,
    ingreso: orden.ingreso,
    entregaEstimada: orden.entregaEstimada,
    servicios: orden.servicios,
    tecnico: orden.tecnico,
    actualizado: fechaHora(),
  }));

  const leads: LeadAdmin[] = [
    {
      id: randomUUID(),
      nombre: "María González",
      telefono: "+58 412-555-0101",
      correo: "maria.gonzalez@example.com",
      sede: "Caracas · Los Ruices",
      vehiculo: "Mazda 3 2020",
      mensaje: "Quiero cotizar la pintura del parachoques trasero.",
      creado: haceHoras(2),
      atendido: false,
    },
    {
      id: randomUUID(),
      nombre: "Carlos Rivas",
      telefono: "+58 414-555-0202",
      sede: "Valencia · San Diego",
      vehiculo: "Toyota Hilux 2022",
      mensaje: "Necesito pulitura completa y revisar unos rayones.",
      creado: haceHoras(8),
      atendido: true,
    },
    {
      id: randomUUID(),
      nombre: "Andrea Pérez",
      telefono: "+58 424-555-0303",
      correo: "andrea.perez@example.com",
      sede: "Maracaibo · Cecilio Acosta",
      mensaje: "¿Atienden seguros? Tengo un siniestro leve en la puerta.",
      creado: haceHoras(20),
      atendido: false,
    },
  ];

  const eventos: EventoSeguridadAdmin[] = [
    {
      id: "1",
      ts: fechaHoraSegundos(),
      nivel: "info",
      tipo: "login_exitoso",
      ip: "127.0.0.1",
      ruta: "/admin/login",
      usuario: DEMO_ADMIN.email,
      detalle: null,
    },
    {
      id: "2",
      ts: haceHoras(3),
      nivel: "warning",
      tipo: "login_fallido",
      ip: "127.0.0.1",
      ruta: "/admin/login",
      usuario: "prueba@example.com",
      detalle: null,
    },
  ];

  return {
    ordenes,
    leads,
    eventos,
    secuenciaEvento: eventos.length,
    rateLimits: new Map(),
  };
}

function estado(): EstadoDemo {
  if (!globalDemo.chromaDemo) {
    globalDemo.chromaDemo = crearEstado();
  }
  return globalDemo.chromaDemo;
}

export function listarOrdenes(filtros: {
  etapa?: number;
  busqueda?: string;
}): OrdenAdmin[] {
  const busqueda = filtros.busqueda?.trim().toLowerCase();
  return estado()
    .ordenes.filter((orden) => {
      if (filtros.etapa && orden.etapa !== filtros.etapa) return false;
      if (!busqueda) return true;
      return [orden.placa, orden.codigo, orden.vehiculo].some((valor) =>
        valor.toLowerCase().includes(busqueda),
      );
    })
    .sort((a, b) => b.actualizado.localeCompare(a.actualizado))
    .slice(0, 100);
}

export function obtenerOrden(id: string): OrdenAdmin | null {
  return estado().ordenes.find((orden) => orden.id === id) ?? null;
}

export function buscarOrdenPublica(
  placa: string,
  codigo: string,
): OrdenPublica | null {
  const orden = estado().ordenes.find(
    (item) => item.placa === placa && item.codigo === codigo,
  );
  if (!orden) return null;
  return {
    codigo: orden.codigo,
    placa: orden.placa,
    vehiculo: orden.vehiculo,
    etapa: orden.etapa,
    ingreso: orden.ingreso,
    entregaEstimada: orden.entregaEstimada,
    servicios: orden.servicios,
  };
}

export function crearOrden(datos: OrdenNueva): OrdenAdmin {
  const actual = estado();
  let codigo = generarCodigoOrden();
  while (actual.ordenes.some((orden) => orden.codigo === codigo)) {
    codigo = generarCodigoOrden();
  }

  const orden: OrdenAdmin = {
    id: randomUUID(),
    codigo,
    placa: datos.placa,
    vehiculo: datos.vehiculo,
    etapa: datos.etapa as EstadoOrden,
    ingreso: datos.ingreso,
    entregaEstimada: datos.entregaEstimada,
    servicios: datos.servicios,
    tecnico: datos.tecnico,
    actualizado: fechaHora(),
  };
  actual.ordenes.unshift(orden);
  return orden;
}

export function actualizarOrden(
  id: string,
  cambios: OrdenActualizada,
): OrdenAdmin | null {
  const orden = estado().ordenes.find((item) => item.id === id);
  if (!orden) return null;

  if (cambios.etapa !== undefined) orden.etapa = cambios.etapa as EstadoOrden;
  if (cambios.tecnico !== undefined) orden.tecnico = cambios.tecnico;
  if (cambios.entregaEstimada !== undefined) {
    orden.entregaEstimada = cambios.entregaEstimada;
  }
  if (cambios.servicios !== undefined) orden.servicios = cambios.servicios;
  orden.actualizado = fechaHora();
  return orden;
}

export function crearLead(datos: LeadValidado, _ip: string): void {
  estado().leads.unshift({
    id: randomUUID(),
    nombre: datos.nombre,
    telefono: datos.telefono,
    correo: datos.correo,
    sede: datos.sede,
    vehiculo: datos.vehiculo,
    mensaje: datos.mensaje,
    creado: fechaHora(),
    atendido: false,
  });
}

export function contarResumen(): {
  total: number;
  enProceso: number;
  entregadas: number;
  leadsHoy: number;
} {
  const actual = estado();
  const haceUnDia = new Date(Date.now() - 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 16)
    .replace("T", " ");
  return {
    total: actual.ordenes.length,
    enProceso: actual.ordenes.filter((orden) => orden.etapa < 5).length,
    entregadas: actual.ordenes.filter((orden) => orden.etapa === 5).length,
    leadsHoy: actual.leads.filter((lead) => lead.creado > haceUnDia).length,
  };
}

export function listarLeads(): LeadAdmin[] {
  return [...estado().leads].sort((a, b) => b.creado.localeCompare(a.creado));
}

export function marcarLeadAtendido(id: string, atendido: boolean): void {
  const lead = estado().leads.find((item) => item.id === id);
  if (lead) lead.atendido = atendido;
}

export function listarEventos(): EventoSeguridadAdmin[] {
  return [...estado().eventos]
    .sort((a, b) => b.ts.localeCompare(a.ts))
    .slice(0, 200);
}

export function registrarEvento(evento: {
  nivel: string;
  tipo: string;
  ip?: string;
  ruta?: string;
  usuario?: string;
  detalle?: unknown;
}): void {
  const actual = estado();
  actual.secuenciaEvento += 1;
  actual.eventos.unshift({
    id: String(actual.secuenciaEvento),
    ts: fechaHoraSegundos(),
    nivel: evento.nivel,
    tipo: evento.tipo,
    ip: evento.ip,
    ruta: evento.ruta,
    usuario: evento.usuario,
    detalle: evento.detalle ?? null,
  });
  if (actual.eventos.length > 200) actual.eventos.length = 200;
}

export function contarEventos(
  tipo: string,
  ip: string,
  minutos: number,
): number {
  const desde = new Date(Date.now() - minutos * 60 * 1000)
    .toISOString()
    .slice(0, 19)
    .replace("T", " ");
  return estado().eventos.filter(
    (evento) => evento.tipo === tipo && evento.ip === ip && evento.ts > desde,
  ).length;
}

export function limitarRateLimit(
  clave: string,
  windowMs: number,
): { contador: number; resetAt: number } {
  const actual = estado();
  const ahora = Date.now();
  const inicioVentana = Math.floor(ahora / windowMs) * windowMs;
  let registro = actual.rateLimits.get(clave);

  if (!registro || registro.ventana !== inicioVentana) {
    registro = { ventana: inicioVentana, contador: 0 };
    actual.rateLimits.set(clave, registro);
  }
  registro.contador += 1;

  return {
    contador: registro.contador,
    resetAt: inicioVentana + windowMs,
  };
}

export function resetRateLimit(clave: string): void {
  estado().rateLimits.delete(clave);
}
