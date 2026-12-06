import type { Metadata } from "next";
import data from "@data/vehiculos.json";
import { CotizadorClient } from "@/components/cotizador/CotizadorClient";
import type { Vehiculo, VehiculoResumen } from "@/lib/types";

export const metadata: Metadata = {
  title: "Cotizador",
  description:
    "Cotiza pintura automotriz por pieza o paquete completo en USD. Selecciona tu vehículo, acabado y nivel de daño. Financiamiento Cashea disponible.",
};

export default function CotizadorPage() {
  const vehiculos: VehiculoResumen[] = (
    data.vehiculos as unknown as Vehiculo[]
  )
    .filter((item) => !item.dimensionesReferenciales)
    .map(({ id, marca, modelo, anio, categoria, areaPintable, popular }) => ({
      id,
      marca,
      modelo,
      anio,
      categoria,
      areaPintable,
      popular,
    }));

  return <CotizadorClient vehiculos={vehiculos} />;
}
