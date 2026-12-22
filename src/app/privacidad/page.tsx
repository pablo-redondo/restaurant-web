import type { Metadata } from 'next';
import BackButton from '@/components/BackButton';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Política de privacidad y protección de datos de Restaurante Marqués conforme al RGPD y la LOPD.',
};

export default function PrivacidadPage() {
  const year = new Date().getFullYear();
  return (
    <section className="margen bg-white pb-24 pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-sala gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.4fr]">
        <h1 className="cartel cartel-lg lg:sticky lg:top-32 lg:self-start">Política de privacidad</h1>
        <div className="max-w-[44em]">

        <div className="space-y-10">
          <div>
            <h2 className="cartel cartel-sm mb-4">Responsable del tratamiento</h2>
            <p>Restaurante Marqués S.L. · Calle Gran Vía, 45, 28013 Madrid · CIF: B-00000000 · Email: info@marquesmadrid.es · Teléfono: +34 91 000 0000.</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Datos que recogemos</h2>
            <p>Recogemos únicamente los datos necesarios para gestionar las reservas y tu cuenta: nombre, apellidos, dirección de correo electrónico, teléfono y preferencias de visita. No recogemos datos de pago en esta web.</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Finalidad y base legal</h2>
            <p>Tus datos se tratan para: (a) gestionar tu reserva y comunicarte cambios — base legal: ejecución de un contrato; (b) enviarte información sobre nuestra carta y eventos si nos das tu consentimiento explícito — base legal: consentimiento.</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Conservación de datos</h2>
            <p>Conservamos tus datos mientras mantengamos una relación contractual contigo y durante los plazos legalmente exigidos (máximo 5 años para datos de reservas conforme a la normativa fiscal).</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Tus derechos</h2>
            <p>Puedes ejercer en cualquier momento tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a info@marquesmadrid.es, adjuntando copia de tu DNI. Tienes derecho a reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Cookies</h2>
            <p>Esta web utiliza exclusivamente cookies técnicas imprescindibles para su funcionamiento (sesión de usuario). No utilizamos cookies de seguimiento ni publicitarias.</p>
          </div>

          <div>
            <h2 className="cartel cartel-sm mb-4">Seguridad</h2>
            <p>Aplicamos medidas técnicas y organizativas adecuadas para proteger tus datos frente a accesos no autorizados, pérdida o divulgación. La transmisión de datos se realiza siempre mediante conexión cifrada (HTTPS).</p>
          </div>

          <p className="border-t-2 border-linea pt-6 text-[15px] text-tinta-suave">Última actualización: junio de {year}</p>
        </div>

        <BackButton href="/" label="Volver al inicio" className="mt-8" />
        </div>
      </div>
    </section>
  );
}
