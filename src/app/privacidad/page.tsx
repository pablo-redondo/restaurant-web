import type { Metadata } from 'next';
import BackButton from '@/components/BackButton';

export const metadata: Metadata = {
  title: 'Privacidad',
  description: 'Marqués es una demo. Qué se guarda si creas una cuenta y cómo pedir que se borre.',
};

const h2 = 'titulo titulo-sm text-forest mb-3';

export default function PrivacidadPage() {
  return (
    <section className="bg-crema margen py-16 sm:py-[88px]">
      <div className="max-w-3xl mx-auto">
        <h1 className="titulo titulo-lg text-forest mb-10">
          Privacidad
        </h1>

        <div className="prose-custom space-y-8 text-texto text-[17px] leading-[1.8]">
          <div>
            <h2 className={h2}>Esto es una demo</h2>
            <p>Marqués no existe. Es un proyecto de portfolio de Pablo Redondo y las reservas no llegan a ningún restaurante. Los formularios sí funcionan, así que no pongas datos reales.</p>
          </div>

          <div>
            <h2 className={h2}>Qué se guarda</h2>
            <p>Si creas una cuenta, el nombre, el correo y la contraseña, que no se guarda tal cual sino como un hash. Si reservas, el día, la hora, la mesa, los comensales y las notas. Las reseñas son públicas y salen con el nombre de tu cuenta. El panel de administración también está abierto para que se pueda probar: cualquiera que entre en él ve las reservas, con el nombre y el correo de quien las hizo.</p>
          </div>

          <div>
            <h2 className={h2}>Para qué se usa</h2>
            <p>Solo para que la demo funcione. No se envían correos, no hay publicidad y no se vende ni se cede nada. La web está en Cloudflare y la API en Fly.io, así que los datos pasan por esas dos empresas. Sus servidores pueden apuntar unos días la dirección IP y la página que pides, para encontrar errores y evitar abusos.</p>
          </div>

          <div>
            <h2 className={h2}>En tu navegador</h2>
            <p>No hay cookies de seguimiento. Puede aparecer una de seguridad de Cloudflare, cf_clearance, que distingue a una persona de un bot. Al iniciar sesión se guarda la sesión en tu navegador y se borra al cerrarla. Si empiezas una reserva sin cuenta, también se guarda ahí mientras inicias sesión.</p>
          </div>

          <div>
            <h2 className={h2}>Borrar tus datos</h2>
            <p>Si has puesto datos tuyos, escríbeme a <a href="mailto:pablo.redondo.costas@gmail.com" className="enlace">pablo.redondo.costas@gmail.com</a> desde el correo de la cuenta y la borro, con sus reservas y sus reseñas. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).</p>
          </div>

          <p className="text-[15px] text-tenue border-t border-[#D8E2DC] pt-6">Última actualización: diciembre de 2026</p>
        </div>

        <div className="mt-12">
          <BackButton href="/" label="Volver al inicio" />
        </div>
      </div>
    </section>
  );
}
