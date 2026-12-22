import type { Metadata } from 'next';
import BackButton from '@/components/BackButton';

export const metadata: Metadata = {
  title: 'Aviso legal',
  description: 'Aviso legal e información sobre el titular del sitio web de Restaurante Marqués.',
};

export default function AvisoLegalPage() {
  const year = new Date().getFullYear();
  return (
    <section className="margen bg-white pb-24 pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-sala gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
        <h1 className="cartel cartel-lg lg:sticky lg:top-32 lg:self-start">Aviso legal</h1>
        <div className="max-w-[44em]">

        <div className="space-y-10">
          <div>
            <h2 className="cartel cartel-sm mb-4">Datos identificativos</h2>
            <p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI-CE), se informa:</p>
            <ul className="mt-3 space-y-1 list-disc pl-5">
              <li><strong>Titular:</strong> Restaurante Marqués S.L.</li>
              <li><strong>CIF:</strong> B-00000000</li>
              <li><strong>Domicilio social:</strong> Calle Gran Vía, 45, 28013 Madrid</li>
              <li><strong>Email:</strong> info@marquesmadrid.es</li>
              <li><strong>Teléfono:</strong> +34 91 000 0000</li>
              <li><strong>Registro Mercantil:</strong> Madrid, Tomo 00000, Folio 00, Hoja M-000000</li>
            </ul>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Objeto y ámbito de aplicación</h2>
            <p>El presente Aviso Legal regula el acceso y uso del sitio web de Restaurante Marqués. El acceso al mismo implica la aceptación plena y sin reservas de las presentes condiciones.</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Propiedad intelectual</h2>
            <p>Todos los contenidos del sitio web (textos, imágenes, diseño, logotipos) son propiedad de Restaurante Marqués S.L. o de terceros que han autorizado su uso. Queda prohibida su reproducción, distribución o comunicación pública sin autorización expresa y por escrito.</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Exclusión de garantías y responsabilidad</h2>
            <p>Restaurante Marqués S.L. no garantiza la disponibilidad continua del sitio web ni la ausencia de errores en sus contenidos. La información sobre carta, horarios y precios puede variar sin previo aviso.</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Legislación aplicable</h2>
            <p>Este Aviso Legal se rige por la legislación española. Para cualquier controversia derivada del acceso o uso de este sitio, las partes se someten a los Juzgados y Tribunales de Madrid.</p>
          </div>

          <p className="border-t-2 border-linea pt-6 text-[15px] text-tinta-suave">Última actualización: junio de {year}</p>
        </div>

        <BackButton href="/" label="Volver al inicio" className="mt-8" />
        </div>
      </div>
    </section>
  );
}
