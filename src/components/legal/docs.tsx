import type { ReactNode } from "react";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/legal/CookieConsent";
import { CONSENT_KEY, CONSENT_MONTHS, legalUpdated, owner, processors, retention } from "@/data/legal";
import { maintenancePrice } from "@/data/plans";

/**
 * The four legal documents: aviso legal, privacidad, cookies, términos.
 *
 * Written for a small Spanish studio under RGPD, LOPDGDD and LSSI-CE, and
 * kept accurate to what the site actually does: no advertising cookies,
 * visit measurement (Vercel Web Analytics) only after consent, one contact
 * form whose data goes by email, payments through Stripe. If the site adds
 * anything that stores data in the browser or loads third-party tracking,
 * the cookie policy, the privacy policy and the consent banner
 * (CookieConsent.tsx) must change with it.
 *
 * Not legal advice. Have them reviewed before relying on them commercially.
 */

export type LegalDoc = {
  title: string;
  intro: string;
  sections: { heading: string; body: ReactNode }[];
};

/** Visible marker for owner data that hasn't been provided yet. */
function Pending({ what }: { what: string }) {
  return (
    <span className="rounded bg-ember/10 px-1.5 py-0.5 font-sans text-[0.8125em] text-ember-deep">
      [pendiente: {what}]
    </span>
  );
}

const ownerName = owner.name || <Pending what="nombre o razón social del titular" />;
const ownerTaxId = owner.taxId || <Pending what="NIF / CIF" />;
const ownerAddress = owner.address || <Pending what="domicilio" />;

const Mail = () => (
  <a href={`mailto:${owner.email}`} className="text-ink underline underline-offset-4 hover:text-ember">
    {owner.email}
  </a>
);

const L = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="text-ink underline underline-offset-4 hover:text-ember">
    {children}
  </Link>
);

const Ext = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer noopener" className="text-ink underline underline-offset-4 hover:text-ember">
    {children}
  </a>
);

export const docs: Record<"notice" | "privacy" | "cookies" | "terms", LegalDoc> = {
  /* ── Aviso legal ─────────────────────────────────────────────────── */
  notice: {
    title: "Aviso legal",
    intro: `Información sobre el titular de esta web y las condiciones para usarla. Última actualización: ${legalUpdated}.`,
    sections: [
      {
        heading: "Titular de la web",
        body: (
          <>
            <p>
              En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de
              la Sociedad de la Información y de Comercio Electrónico (LSSI-CE),
              se informa de los datos del titular de este sitio web:
            </p>
            <ul>
              <li>Titular: {ownerName}</li>
              <li>NIF / CIF: {ownerTaxId}</li>
              <li>Domicilio: {ownerAddress}</li>
              <li>Nombre comercial: {owner.brand}</li>
              <li>Correo electrónico: <Mail /></li>
              <li>Actividad: diseño y desarrollo web, identidad de marca, tiendas online y marketing digital.</li>
            </ul>
          </>
        ),
      },
      {
        heading: "Condiciones de uso",
        body: (
          <p>
            El acceso a esta web es libre y gratuito, y atribuye la condición de
            usuario a quien la visita. El usuario se compromete a usarla de forma
            lícita, sin dañar su funcionamiento ni los derechos de terceros, y a
            no introducir en el formulario de contacto información falsa o de
            otras personas sin su autorización.
          </p>
        ),
      },
      {
        heading: "Propiedad intelectual e industrial",
        body: (
          <p>
            Los textos, diseños, imágenes, logotipos, código y demás contenidos de
            esta web pertenecen a {owner.brand} o a terceros que han autorizado su
            uso, y están protegidos por la normativa de propiedad intelectual e
            industrial. No se permite su reproducción, distribución o
            transformación sin autorización expresa, salvo para uso personal y
            privado. Las marcas y logotipos de terceros que aparecen en la web
            (por ejemplo, las herramientas con las que trabajamos o los proyectos
            de clientes) pertenecen a sus respectivos titulares.
          </p>
        ),
      },
      {
        heading: "Responsabilidad",
        body: (
          <>
            <p>
              Trabajamos para que la información de la web sea correcta y esté al
              día, pero no garantizamos la ausencia de errores ni la disponibilidad
              continua del sitio. Los precios publicados son orientativos y no
              constituyen una oferta vinculante: cada proyecto se presupuesta de
              forma individual.
            </p>
            <p>
              La web puede contener enlaces a sitios de terceros. No somos
              responsables de sus contenidos ni de sus políticas, que conviene
              revisar al visitarlos.
            </p>
          </>
        ),
      },
      {
        heading: "Protección de datos y cookies",
        body: (
          <p>
            El tratamiento de los datos personales se explica en la{" "}
            <L href="/legal/privacy">política de privacidad</L>, y el uso de
            cookies en la <L href="/legal/cookies">política de cookies</L>.
          </p>
        ),
      },
      {
        heading: "Legislación aplicable",
        body: (
          <p>
            Este aviso legal se rige por la legislación española. Para cualquier
            controversia, las partes se someten a los juzgados y tribunales que
            correspondan conforme a la ley; cuando el usuario sea consumidor, los
            de su domicilio.
          </p>
        ),
      },
    ],
  },

  /* ── Política de privacidad ──────────────────────────────────────── */
  privacy: {
    title: "Política de privacidad",
    intro: `Qué datos tratamos, para qué y cuáles son tus derechos. Última actualización: ${legalUpdated}.`,
    sections: [
      {
        heading: "Responsable del tratamiento",
        body: (
          <ul>
            <li>Responsable: {ownerName}</li>
            <li>NIF / CIF: {ownerTaxId}</li>
            <li>Domicilio: {ownerAddress}</li>
            <li>Contacto para cualquier tema de privacidad: <Mail /></li>
          </ul>
        ),
      },
      {
        heading: "Qué datos tratamos",
        body: (
          <>
            <p>
              <strong>Si nos escribes por el cuestionario o el formulario de
              contacto:</strong> tu nombre, tu correo electrónico y, si decides
              darlos, tu teléfono, las respuestas sobre tu negocio y tu proyecto, y
              el mensaje que añadas. No pedimos datos especialmente protegidos;
              por favor, no los incluyas.
            </p>
            <p>
              <strong>Si solo navegas:</strong> el servidor que aloja la web
              registra datos técnicos de la conexión (como la dirección IP, el
              navegador y la hora de la visita) para poder servir la página y
              protegerla frente a abusos. Solo si lo aceptas en el aviso de
              cookies, contamos las visitas con Vercel Web Analytics, que no usa
              cookies ni identifica a los visitantes: suma páginas vistas de forma
              agregada. No usamos herramientas de publicidad y no creamos perfiles
              de los visitantes.
            </p>
          </>
        ),
      },
      {
        heading: "Para qué los usamos y con qué base legal",
        body: (
          <ul>
            <li>
              <strong>Responder a tu solicitud y enviarte una propuesta o
              presupuesto.</strong> Base legal: tu consentimiento al enviar el
              formulario y la aplicación de medidas precontractuales a petición
              tuya (art. 6.1.a y 6.1.b del RGPD).
            </li>
            <li>
              <strong>Gestionar el proyecto si llegamos a trabajar juntos</strong>,
              incluida la facturación. Base legal: la ejecución del contrato y el
              cumplimiento de obligaciones legales (art. 6.1.b y 6.1.c del RGPD).
            </li>
            <li>
              <strong>Mantener la web segura</strong> y evitar envíos automáticos
              o abusivos del formulario. Base legal: nuestro interés legítimo en
              proteger el sitio (art. 6.1.f del RGPD).
            </li>
            <li>
              <strong>Contar las visitas de forma agregada</strong>, para saber
              qué páginas funcionan. Base legal: tu consentimiento en el aviso de
              cookies (art. 6.1.a del RGPD), que puedes retirar cuando quieras
              desde «Configurar cookies».
            </li>
          </ul>
        ),
      },
      {
        heading: "Cuánto tiempo los conservamos",
        body: (
          <p>
            Si no llegamos a trabajar juntos, conservamos los datos de tu
            solicitud durante {retention} desde el último contacto, por si
            retomamos la conversación, y después los eliminamos. Si contratas un
            proyecto, los conservamos mientras dure la relación y, después,
            durante los plazos que exige la ley (por ejemplo, la normativa fiscal).
            Puedes pedirnos que los borremos antes en cualquier momento.
          </p>
        ),
      },
      {
        heading: "Con quién los compartimos",
        body: (
          <>
            <p>
              No vendemos ni cedemos tus datos a terceros. Para funcionar, la web
              usa proveedores que tratan datos por cuenta nuestra (encargados del
              tratamiento), con contrato y solo para prestar su servicio:
            </p>
            <ul>
              {processors.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong> — {p.role}. Datos: {p.data}.
                  Ubicación: {p.country}.
                </li>
              ))}
            </ul>
            <p>
              Vercel y Resend están en Estados Unidos; Stripe trata los datos en
              la Unión Europea. Las transferencias a Estados Unidos se
              realizan con las garantías previstas en el RGPD, como el Marco de
              Privacidad de Datos UE-EE. UU. o las cláusulas contractuales tipo
              aprobadas por la Comisión Europea. Solo comunicaremos datos a
              autoridades cuando una ley lo exija.
            </p>
          </>
        ),
      },
      {
        heading: "Tus derechos",
        body: (
          <>
            <p>
              Puedes ejercer en cualquier momento tus derechos de acceso,
              rectificación, supresión, oposición, limitación del tratamiento y
              portabilidad, y retirar el consentimiento que nos diste, escribiendo
              a <Mail />. Te responderemos en el plazo máximo de un mes.
            </p>
            <p>
              Si consideras que no hemos tratado tus datos correctamente, puedes
              presentar una reclamación ante la Agencia Española de Protección de
              Datos (<Ext href="https://www.aepd.es">www.aepd.es</Ext>).
            </p>
          </>
        ),
      },
      {
        heading: "Otros puntos",
        body: (
          <ul>
            <li>
              La web no está dirigida a menores de 14 años, y no tratamos
              conscientemente sus datos.
            </li>
            <li>
              No tomamos decisiones automatizadas ni elaboramos perfiles con tus
              datos.
            </li>
            <li>
              Si cambiamos esta política, publicaremos aquí la nueva versión con
              su fecha.
            </li>
          </ul>
        ),
      },
    ],
  },

  /* ── Política de cookies ─────────────────────────────────────────── */
  cookies: {
    title: "Política de cookies",
    intro: `Qué cookies y tecnologías parecidas usa esta web y cómo elegir (resumen: ninguna de publicidad, y la medición de visitas solo si la aceptas). Última actualización: ${legalUpdated}.`,
    sections: [
      {
        heading: "Qué son las cookies",
        body: (
          <p>
            Las cookies son pequeños archivos que una web guarda en tu navegador
            para recordar información entre visitas, por ejemplo para analizar
            cómo se usa o para mostrar publicidad. Otras tecnologías parecidas,
            como el almacenamiento local del navegador, siguen las mismas reglas.
          </p>
        ),
      },
      {
        heading: "Qué usa esta web",
        body: (
          <>
            <p>
              <strong>Ninguna cookie de publicidad ni de redes sociales.</strong>{" "}
              Esta web no crea perfiles ni te muestra anuncios. Usa solo esto:
            </p>
            <div className="not-prose -mx-1 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-[0.8125rem] leading-relaxed">
                <thead>
                  <tr className="border-b border-line-strong text-ink">
                    <th className="px-2 py-2 font-medium">Nombre</th>
                    <th className="px-2 py-2 font-medium">Titular</th>
                    <th className="px-2 py-2 font-medium">Tipo y finalidad</th>
                    <th className="px-2 py-2 font-medium">Duración</th>
                  </tr>
                </thead>
                <tbody className="align-top text-ink-soft">
                  <tr className="border-b border-line">
                    <td className="px-2 py-2.5 font-mono text-[0.75rem] text-ink">{CONSENT_KEY}</td>
                    <td className="px-2 py-2.5">Propia</td>
                    <td className="px-2 py-2.5">
                      Técnica, necesaria. Guarda en el almacenamiento local de tu
                      navegador lo que has elegido en el aviso de cookies (si
                      permites o no la medición de visitas) y la fecha. No te
                      identifica.
                    </td>
                    <td className="px-2 py-2.5">{CONSENT_MONTHS} meses; después te volvemos a preguntar</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="px-2 py-2.5 text-ink">Vercel Web Analytics</td>
                    <td className="px-2 py-2.5">Vercel Inc. (tercero)</td>
                    <td className="px-2 py-2.5">
                      Analítica, <strong className="text-ink">solo si la aceptas</strong>.
                      Cuenta las páginas vistas de forma agregada para saber qué
                      contenido funciona. No instala cookies ni guarda nada en tu
                      navegador: el servidor calcula un identificador temporal a
                      partir de la petición, que no permite saber quién eres y no
                      sirve para seguirte por otras webs.
                    </td>
                    <td className="px-2 py-2.5">El identificador temporal se descarta a las 24 horas</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Mientras no aceptes la medición de visitas, el script de Vercel Web
              Analytics no se carga. Si la rechazas, la web funciona exactamente
              igual.
            </p>
            <p>
              Las tipografías se sirven desde nuestro propio servidor, sin
              conectar con Google, y no hay vídeos, mapas ni botones sociales
              incrustados de terceros.
            </p>
            <p>
              Si pagas un proyecto desde la página de gestiones y pagos, el pago
              se hace en la página de Stripe (checkout.stripe.com), que usa sus
              propias cookies necesarias para cobrar y prevenir el fraude. Se rigen
              por la <Ext href="https://stripe.com/es/legal/cookies-policy">política de cookies de Stripe</Ext>.
            </p>
          </>
        ),
      },
      {
        heading: "Cómo aceptar, rechazar o cambiar tu elección",
        body: (
          <>
            <p>
              La primera vez que entras te mostramos un aviso con los botones
              «Aceptar» y «Rechazar», al mismo nivel, y la opción «Configurar». Si
              lo cierras sin elegir, no se activa nada opcional.
            </p>
            <p>
              Puedes cambiar de opinión o retirar tu consentimiento cuando quieras,
              tan fácilmente como lo diste, desde el enlace «Configurar cookies» al
              pie de cada página o aquí mismo:{" "}
              <CookieSettingsButton className="cursor-pointer text-ink underline underline-offset-4 hover:text-ember">
                Configurar cookies
              </CookieSettingsButton>
              . Si retiras el permiso, la medición se detiene en ese momento.
            </p>
          </>
        ),
      },
      {
        heading: "Cómo gestionar las cookies en tu navegador",
        body: (
          <>
            <p>
              Además, puedes revisar y borrar las cookies y los datos que guarda
              cualquier web desde la configuración de tu navegador:
            </p>
            <ul>
              <li><Ext href="https://support.google.com/chrome/answer/95647">Google Chrome</Ext></li>
              <li><Ext href="https://support.mozilla.org/es/kb/Borrar%20cookies">Mozilla Firefox</Ext></li>
              <li><Ext href="https://support.apple.com/es-es/guide/safari/sfri11471/mac">Safari</Ext></li>
              <li><Ext href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09">Microsoft Edge</Ext></li>
            </ul>
          </>
        ),
      },
      {
        heading: "Más información",
        body: (
          <p>
            Para cualquier duda sobre esta política o sobre tus datos, escríbenos
            a <Mail /> o consulta la{" "}
            <L href="/legal/privacy">política de privacidad</L>.
          </p>
        ),
      },
    ],
  },

  /* ── Términos y condiciones ──────────────────────────────────────── */
  terms: {
    title: "Términos y condiciones",
    intro: `Condiciones generales para los servicios de diseño y desarrollo que contratas con nosotros. Última actualización: ${legalUpdated}.`,
    sections: [
      {
        heading: "Objeto",
        body: (
          <p>
            Estas condiciones regulan la contratación de los servicios de{" "}
            {owner.brand} (diseño y desarrollo web, tiendas online, identidad de
            marca, SEO, publicidad digital y desarrollo a medida). Las condiciones
            concretas de cada proyecto —alcance, precio, plazos y entregables— se
            recogen en el presupuesto o propuesta que aceptes, que prevalece sobre
            estas condiciones generales en lo que las contradiga.
          </p>
        ),
      },
      {
        heading: "Presupuestos y contratación",
        body: (
          <>
            <p>
              Los precios que aparecen en la web son orientativos («desde») y no
              son una oferta vinculante. Tras conocer tu proyecto te enviamos un
              presupuesto detallado, válido durante 30 días salvo que indique otro
              plazo.
            </p>
            <p>
              El contrato se perfecciona cuando aceptas el presupuesto por escrito
              (un correo electrónico es suficiente) y, en su caso, abonas el pago
              inicial indicado en él.
            </p>
          </>
        ),
      },
      {
        heading: "Precio y pagos",
        body: (
          <p>
            Salvo que el presupuesto diga otra cosa, los precios no incluyen IVA
            ni costes de terceros (dominio, alojamiento, licencias, plantillas de
            pago, tarifas de pasarelas de pago o inversión publicitaria), que se
            indicarán por separado. La forma y los plazos de pago se fijan en cada
            presupuesto; es habitual un pago inicial para empezar y el resto a la
            entrega.
          </p>
        ),
      },
      {
        heading: "Formas de pago",
        body: (
          <>
            <p>
              Cuando el presupuesto está aceptado te enviamos un código de pago
              personal. Con él, en la página de{" "}
              <Link href="/gestiones">gestiones y pagos</Link>, puedes elegir entre
              las formas de pago que te ofrezcamos para ese proyecto:
            </p>
            <ul>
              <li>
                <strong>Pago único:</strong> el importe total al empezar.
              </li>
              <li>
                <strong>Dos pagos:</strong> el 50 % al empezar y el 50 % restante a la
                entrega del proyecto.
              </li>
              <li>
                <strong>Cuota mensual con permanencia:</strong> el importe total
                repartido en cuotas mensuales durante el periodo de permanencia que
                se indique (normalmente 12 meses). Te comprometes a mantener la
                suscripción durante todo ese periodo; si la cancelas antes, deberás
                abonar las cuotas pendientes hasta completarlo. Terminada la
                permanencia, la suscripción continúa como servicio de mantenimiento
                por la misma cuota hasta que nos pidas cancelarla, con efecto al
                final del mes en curso.
              </li>
            </ul>
            <p>
              Los pagos se procesan con Stripe; no guardamos los datos de tu
              tarjeta. Si un pago o una cuota no se completa, podremos pausar el
              trabajo o el servicio hasta que se regularice.
            </p>
          </>
        ),
      },
      {
        heading: "Plazos y colaboración",
        body: (
          <p>
            Los plazos de entrega se indican en el presupuesto y dependen de que
            recibamos a tiempo los contenidos, accesos y aprobaciones que
            necesitamos de ti. Los retrasos por esta causa amplían el plazo en la
            misma medida. Cada proyecto incluye las rondas de revisión indicadas en
            el presupuesto; los cambios fuera de ese alcance se presupuestan
            aparte.
          </p>
        ),
      },
      {
        heading: "Tus obligaciones",
        body: (
          <p>
            Te comprometes a facilitar información veraz y a disponer de los
            derechos sobre los textos, imágenes, logotipos y demás materiales que
            nos entregues para el proyecto, respondiendo frente a reclamaciones de
            terceros por su uso.
          </p>
        ),
      },
      {
        heading: "Propiedad del trabajo",
        body: (
          <p>
            Una vez abonado el importe total, te pertenecen los derechos de uso y
            explotación sobre el diseño y los desarrollos realizados
            específicamente para tu proyecto. Quedan excluidos los componentes de
            terceros, que se rigen por sus propias licencias, y las herramientas o
            código genérico propios que reutilizamos entre proyectos, sobre los
            que te concedemos una licencia de uso indefinida. Salvo que nos digas
            lo contrario, podremos mostrar el proyecto terminado en nuestro
            portfolio.
          </p>
        ),
      },
      {
        heading: "Garantía y mantenimiento",
        body: (
          <p>
            Corregimos sin coste los errores de funcionamiento atribuibles a
            nuestro trabajo que nos comuniques durante los 30 días siguientes a la
            entrega, salvo que el presupuesto indique otro plazo. Las nuevas
            funcionalidades se presupuestan aparte. El mantenimiento continuado
            (actualizaciones, copias de seguridad, seguridad y pequeños cambios) es
            opcional y se contrata aparte mediante una cuota mensual, desde{" "}
            {maintenancePrice("es")} (IVA no incluido), con el importe y las
            condiciones que se indiquen en su propuesta.
          </p>
        ),
      },
      {
        heading: "Responsabilidad",
        body: (
          <p>
            Ponemos todos los medios razonables para que el resultado funcione
            correctamente, pero no garantizamos resultados comerciales concretos
            (como un número de ventas o una posición en Google), ya que dependen de
            factores ajenos a nosotros. No respondemos de las caídas o fallos de
            servicios de terceros (alojamiento, pasarelas de pago, plataformas
            publicitarias).
          </p>
        ),
      },
      {
        heading: "Desistimiento (consumidores)",
        body: (
          <p>
            Si contratas como consumidor y a distancia, dispones de 14 días
            naturales desde la aceptación para desistir sin necesidad de
            justificación, escribiéndonos a <Mail />. Si nos pides expresamente
            que empecemos a trabajar antes de que termine ese plazo, deberás abonar
            la parte del servicio ya prestada, y perderás el derecho de
            desistimiento una vez el servicio se haya completado.
          </p>
        ),
      },
      {
        heading: "Protección de datos",
        body: (
          <p>
            Tratamos tus datos según la{" "}
            <L href="/legal/privacy">política de privacidad</L>. Si para el
            proyecto tenemos que acceder a datos personales de tus clientes,
            firmaremos el correspondiente contrato de encargo del tratamiento.
          </p>
        ),
      },
      {
        heading: "Legislación aplicable",
        body: (
          <p>
            Estas condiciones se rigen por la legislación española. Si eres
            consumidor, serán competentes los juzgados de tu domicilio.
          </p>
        ),
      },
    ],
  },
};
