export type Categoria = "sedan" | "coupe" | "suv" | "pickup" | "camion";

export type TipoPintura = "bicapa" | "tricapa" | "mate" | "poliuretano";

export type TipoDano = "pintura" | "latoneria" | "reemplazo";

export type PiezaId =
  | "parachoques-delantero"
  | "parachoques-trasero"
  | "capo"
  | "techo"
  | "puerta-1"
  | "puerta-2"
  | "puerta-3"
  | "puerta-4"
  | "guardafango-1"
  | "guardafango-2"
  | "maleta";

export interface Dimensiones {
  largo: number;
  ancho: number;
  alto: number;
  distanciaEjes: number;
}

export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  categoria: Categoria;
  dimensiones: Dimensiones;
  areaPintable: number;
  silueta: string;
  popular: boolean;
  generacion: string;
  fuente: string;
  dimensionesReferenciales?: boolean;
}

export type VehiculoResumen = Pick<
  Vehiculo,
  "id" | "marca" | "modelo" | "anio" | "categoria" | "areaPintable" | "popular"
>;

export interface VehiculosData {
  meta: {
    version: string;
    generado: string;
    moneda: string;
    fuente: string;
    fuenteUrl: string;
    licenciaDatos: string;
    notaArea: string;
    total: number;
    porCategoria: Record<Categoria, number>;
    errores: { make: string; error: string }[];
  };
  vehiculos: Vehiculo[];
}

export interface PiezaDefinicion {
  id: PiezaId;
  nombre: string;
  factor: number;
  manoObra: number;
  max: number;
  grupo: "frontal" | "trasera" | "lateral" | "superior";
}

export interface PiezaSeleccionada {
  id: PiezaId;
  cantidad: number;
}

export interface LineaCotizacion {
  id: PiezaId;
  nombre: string;
  cantidad: number;
  area: number;
  material: number;
  manoObra: number;
  total: number;
}

export interface PlanCashea {
  inicial: number;
  cuotas: number[];
  total: number;
}

export interface ResultadoCotizacion {
  vehiculo: {
    marca: string;
    modelo: string;
    anio: number;
    categoria: Categoria;
  };
  tipoPintura: TipoPintura;
  tipoDano: TipoDano;
  area: number;
  sizeFactor: number;
  lineas: LineaCotizacion[];
  subtotalPiezas: number;
  paquete: {
    material: number;
    manoObra: number;
    insumos: number;
    total: number;
    referenciaPiezas: number;
    ahorroPorcentaje: number;
  };
  total: number;
  rango: { min: number; max: number };
  cashea: PlanCashea;
}

export type EstadoOrden = 1 | 2 | 3 | 4 | 5;

export interface EtapaRastreo {
  id: EstadoOrden;
  nombre: string;
  descripcion: string;
}

export interface OrdenRastreo {
  codigo: string;
  placa: string;
  vehiculo: string;
  etapa: EstadoOrden;
  ingreso: string;
  entregaEstimada: string;
  servicios: string[];
  tecnico: string;
}

export type Rol = "admin" | "operador";

export interface UsuarioSesion {
  id: string;
  email: string;
  nombre: string;
  role: Rol;
}

export type OrdenPublica = Omit<OrdenRastreo, "tecnico">;

export interface OrdenAdmin extends OrdenRastreo {
  id: string;
  actualizado: string;
}

export interface LeadAdmin {
  id: string;
  nombre: string;
  telefono: string;
  correo?: string;
  sede: string;
  vehiculo?: string;
  mensaje: string;
  creado: string;
  atendido: boolean;
}

export interface EventoSeguridadAdmin {
  id: string;
  ts: string;
  nivel: string;
  tipo: string;
  ip?: string;
  ruta?: string;
  usuario?: string;
  detalle: unknown;
}

export interface CotizacionGuardada {
  id: string;
  codigo: string;
  creado: string;
  vehiculo: string;
  tipoPintura: TipoPintura;
  tipoDano: TipoDano;
  total: number;
  casheaInicial: number;
  paqueteCompleto: boolean;
}
