import { SUPPORT_EMAIL } from '../../components/support/faq'

export const LEGAL_DOCS = {
  terms: {
    kicker: 'LEGAL',
    title: 'Términos y condiciones',
    updated: '28 de noviembre de 2026',
    sections: [
      {
        heading: 'Qué es DEVUTEC',
        paragraphs: [
          'DEVUTEC es una plataforma que conecta a negocios (clientes) con estudiantes y egresados (freelancers) para proyectos de desarrollo de software.',
          'Al crear una cuenta, aceptas estos términos. Si no estás de acuerdo, no uses la plataforma.',
        ],
      },
      {
        heading: 'Cuentas',
        paragraphs: [
          'Cada persona puede tener una sola cuenta y es responsable de mantener su contraseña en secreto.',
          'Los estudiantes se registran con su correo universitario (el que termina en .edu.pe). También pueden subir la foto de su carnet universitario para que DEVUTEC la revise y su perfil muestre «Carnet verificado».',
          'La información de tu perfil debe ser real. DEVUTEC puede suspender cuentas con datos falsos o que incumplan estos términos.',
        ],
      },
      {
        heading: 'Proyectos y postulaciones',
        paragraphs: [
          'El cliente publica un proyecto con su descripción, presupuesto y fecha límite. Los freelancers pueden postular con una propuesta.',
          'El cliente propone el plazo. Al postular, el estudiante puede aceptarlo o proponer otro precio y otra fecha (contraoferta), y también cómo se reparte el pago entre las etapas.',
          'El cliente elige libremente qué postulación acepta. Al aceptar una, se crea un contrato con el precio, el plazo y el reparto de esa postulación.',
          'El cliente puede adjuntar el logo, fotos y un PDF de su negocio. DEVUTEC revisa y limpia cada archivo antes de guardarlo. El cliente declara que tiene derecho a usar lo que sube.',
        ],
      },
      {
        heading: 'Pago en garantía',
        paragraphs: [
          'El trabajo se divide en cuatro etapas: Descubrimiento, Diseño, Desarrollo y Entrega final. El reparto estándar es 10 %, 30 %, 40 % y 10 %, más una bolsa de emergencia de 10 %. El estudiante puede proponer otro reparto al postular, siempre que cada parte del pago siga siendo la mitad.',
          'El cliente paga en dos partes y DEVUTEC retiene el dinero en garantía. Pago 1 (50 %): al aceptar la postulación; cubre Descubrimiento, Diseño y la bolsa de emergencia. Pago 2 (50 %): después de aprobar el Diseño; cubre Desarrollo y Entrega final.',
          'El estudiante entrega cada etapa y el cliente la aprueba o pide cambios. El monto de una etapa se libera al estudiante cuando el cliente la aprueba.',
          'Si el pago 2 no se hace dentro del plazo (7 días, salvo que se indique otro), DEVUTEC envía recordatorios y luego cierra el contrato: el estudiante recibe lo de las etapas aprobadas y la bolsa de emergencia, y al cliente se le devuelve lo que no se liberó.',
          'El cliente puede cancelar el contrato mientras no haya aprobado ninguna etapa; en ese caso se le devuelve lo que pagó. Después de aprobar una etapa ya no se puede cancelar: si hay un problema, se escribe a soporte.',
          'La comisión de DEVUTEC (10 %) va incluida en el total que paga el cliente y solo se cobra sobre lo que se libera.',
        ],
      },
      {
        heading: 'Reseñas',
        paragraphs: [
          'Cuando un contrato se confirma, cada parte puede dejar una reseña pública de la otra. Las reseñas deben ser honestas y respetuosas.',
        ],
      },
      {
        heading: 'Conducta',
        paragraphs: [
          'Está prohibido publicar contenido ilegal, ofensivo o engañoso, y acordar pagos por fuera de la plataforma para evitar la garantía.',
          'Antes de que exista un contrato no se pueden compartir datos de contacto (celular, correo o redes) en proyectos ni postulaciones. DEVUTEC no comparte los celulares de cliente y estudiante: todo se coordina dentro de la plataforma.',
          'Durante los 12 meses siguientes a conocerse en DEVUTEC, un cliente y un estudiante no pueden contratarse ni pagarse por fuera de la plataforma. Los textos que lo intenten se bloquean y quedan registrados.',
          'Cualquier persona puede reportar a la otra parte de su contrato o postulación. Según la gravedad y si se repite, DEVUTEC puede dar una advertencia, suspender la cuenta o cerrarla.',
        ],
      },
      {
        heading: 'Contacto',
        paragraphs: [`Si tienes dudas sobre estos términos, escríbenos a ${SUPPORT_EMAIL}.`],
      },
    ],
  },
  privacy: {
    kicker: 'LEGAL',
    title: 'Política de privacidad',
    updated: '28 de noviembre de 2026',
    sections: [
      {
        heading: 'Qué datos guardamos',
        paragraphs: [
          'Tu nombre, correo, contraseña (cifrada, nunca la vemos), tu rol y, si eres freelancer, los datos de tu perfil: universidad, ciclo, tarifa, portafolio y usuario de GitHub.',
          'Si eres estudiante y subes la foto de tu carnet universitario, la guardamos para verificar que estudias en una universidad. Solo la ven tú y el equipo administrador de DEVUTEC.',
          'Si eres cliente y adjuntas el logo, fotos o un PDF de tu negocio, los guardamos después de revisarlos y limpiarlos (quitamos los metadatos de las imágenes y lo que se puede ejecutar en los PDF).',
          'También guardamos los proyectos, postulaciones, contratos, pagos y reseñas que creas en la plataforma.',
        ],
      },
      {
        heading: 'Para qué los usamos',
        paragraphs: [
          'Para que funcione la plataforma: mostrar tu perfil, gestionar contratos y pagos en garantía, y enviarte correos sobre tus postulaciones, contratos y pagos.',
          'No vendemos ni compartimos tus datos con terceros con fines publicitarios.',
          'Antes del contrato revisamos de forma automática los textos de proyectos y postulaciones para bloquear datos de contacto y pedidos de pagar por fuera. Los intentos y los reportes quedan registrados para que el equipo los revise.',
        ],
      },
      {
        heading: 'Quién puede verlos',
        paragraphs: [
          'Tu perfil de freelancer y tus reseñas son públicos para los usuarios de DEVUTEC. Tu correo y tu contraseña no se muestran a nadie.',
          'El equipo administrador de DEVUTEC puede ver los pagos para supervisar la garantía.',
          'Los archivos que adjunta el cliente solo los pueden ver y descargar el propio cliente, el estudiante que contrate para ese proyecto y el equipo administrador. Los demás estudiantes solo ven cuántos archivos hay.',
        ],
      },
      {
        heading: 'Servicios externos e inteligencia artificial',
        paragraphs: [
          'Para algunas funciones usamos servicios de otras empresas que guardan o procesan datos fuera del Perú (en Estados Unidos o en la Unión Europea):',
          'Inteligencia artificial (Claude, de Anthropic): procesa lo que escribes al asistente de proyectos, a la traductora y a las demás ayudas con IA, y los archivos que adjuntas para describirlos. Solo enviamos lo necesario para responder. La IA puede equivocarse: revisa siempre lo que propone.',
          'Pagos (Stripe): procesa los pagos con tarjeta. DEVUTEC no guarda los datos de tu tarjeta.',
          'Métricas (Amplitude): solo si el cliente las activa para su web. Contamos visitas y acciones sin guardar la IP, el nombre ni otros datos que identifiquen al visitante.',
          'Inicio de sesión con Google: si eliges entrar con Google, Google nos comparte tu nombre y tu correo.',
        ],
      },
      {
        heading: 'Permisos de la app móvil',
        paragraphs: [
          'La app puede pedir tu ubicación (para mostrar proyectos cercanos), la cámara (para escanear códigos QR de perfiles), tus fotos (para adjuntar el logo o fotos de tu negocio) y tu huella o rostro (para entrar más rápido). Todos son opcionales y puedes quitarlos desde los ajustes de tu teléfono.',
        ],
      },
      {
        heading: 'Tus derechos',
        paragraphs: [
          `De acuerdo con la Ley N.° 29733, Ley de Protección de Datos Personales del Perú, puedes pedir acceder, corregir o eliminar tus datos escribiendo a ${SUPPORT_EMAIL}.`,
        ],
      },
    ],
  },
}