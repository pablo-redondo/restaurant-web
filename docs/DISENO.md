# Diseño: decisiones y cambios

Registro de las revisiones de diseño. La línea (verde bosque, lima y crema; Syne y Plus Jakarta Sans) está resumida en el [README](../README.md#diseño).

## Diciembre de 2026: revisión de todas las pantallas

Se revisaron las 16 pantallas a 360, 390, 768, 1024, 1440 y 1920 px, con las guías de [Modern Web Guidance](https://github.com/GoogleChrome/modern-web-guidance) (equipo de Chrome) como referencia. La línea visual no cambia; se le saca más partido.

### Toda la web

| Antes | Ahora | Por qué |
|---|---|---|
| Menú móvil desplegable | Pantalla completa, con el estado del local y las dos acciones | `<dialog>` nativo: foco, Escape y fondo bloqueado los pone el navegador |
| Botones de la barra en píldora | Misma forma que el resto | Una sola forma de botón en toda la web |
| Pie con el horario completo y, después, con el rótulo a todo el ancho | Dos líneas: marca, si está abierto ahora, enlaces, contacto y avisos legales | Ocupaba casi una pantalla y repetía lo que ya está en Contacto |
| «Reservar mesa» fijo desde el principio en el móvil | Aparece al pasar la cabecera, y no en acceso ni registro | Repetía el botón que ya se veía |
| Cambio de página en seco | Fundido breve; la barra no se mueve | View Transitions; sin soporte, cambia como antes |
| Barra de lectura en JavaScript | CSS (`animation-timeline`) | No trabaja en cada evento de scroll |
| El aro del cursor tapaba el texto de los botones | Sobre un botón queda en halo | Legibilidad |
| «Cargando...» | Siluetas del contenido | La página no salta al llegar los datos |

### Pantalla a pantalla

- **Portada**: reserva rápida. Lleva a `/reservations?date=…&time=…&guests=…`; si el enlace trae un día cerrado o una hora pasada, se queda en el primer paso.
- **Reseñas**: scroll nativo con `scroll-snap`, así que en el móvil se pasa con el dedo. Se mantienen las tres visibles y los 10 segundos; en el móvil se ve una para no alargar la página. Botón de pausa (WCAG 2.2.2).
- **Carta**: el plato firma de cada sección va destacado.
- **Nosotros**: la línea de la cronología se llena al bajar.
- **Contacto**: esquema de metro, con los tramos proporcionales a los minutos a pie.
- **Reservar, paso 2**: plano de la sala. Las ocupadas y las pequeñas se ven, pero no se pueden elegir.
- **Mis reservas**: próxima visita destacada y fichas más compactas en el móvil.
- **Detalle**: diálogo propio para cancelar, con el foco en «Mantenerla», en vez de `confirm()` y `alert()`.
- **Acceso y registro**: foto también en el móvil y botón para ver la contraseña.
- **Mi cuenta** (nueva, en la web y en el panel): cambiar la contraseña. En la cuenta de la demo explica por qué no se puede.
- **404**: el cero es una mesa.
- **Panel, reservas**: por debajo de 1280 px la tabla pasa a fichas. En el móvil, «Confirmar» y «Cancelar» quedaban fuera de la pantalla.
- **Panel, mesas**: el mismo plano que ve el cliente.

### Límites conocidos

- La API no guarda la posición de cada mesa: en el plano se reparten por número, y así se avisa.
- Las fotos son dos y se reutilizan con distintos encuadres. Faltan fotos de platos.
- Los efectos ligados al scroll necesitan `animation-timeline`; en los navegadores sin soporte la página se ve igual, quieta.
