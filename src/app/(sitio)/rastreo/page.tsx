import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { RastreoClient } from "@/components/rastreo/RastreoClient";

export const metadata: Metadata = {
  title: "Rastreo de orden",
  description:
    "Consulta el avance real de tu vehículo en ChromaAuto: recepción, latonería, cabina de pintura, pulitura y entrega.",
};

export default function RastreoPage() {
  return (
    <>
      <PageHero
        eyebrow="Rastreo de orden"
        title={
          <>
            Tu carro,
            <br />
            en cada <span className="text-steel">etapa.</span>
          </>
        }
        description="Sin llamadas ni suposiciones. Consulta con tu placa o número de orden el avance real del taller y la fecha estimada de entrega."
      />
      <RastreoClient />
    </>
  );
}
