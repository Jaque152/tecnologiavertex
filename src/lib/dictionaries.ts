export type Language = "es" | "en";

export const dictionaries = {
  es: {
    nav: {
      home: "Inicio",
      about: "Quiénes somos",
      services: "Programas",
      contact: "Contacto",
      plan: "Diseñar ruta",
      announcement:
        "Capacitación digital ejecutiva · Acceso inmediato · Facturación en MXN",
    },
    home: {
      hero: {
        eyebrow: "Formación ejecutiva digital",
        titleLine1: "Impulsamos mentes",
        titleLine2: "que ",
        titleHighlight: "transforman",
        titleLine3: "organizaciones",
        desc: "Diseñamos experiencias de aprendizaje ágiles para profesionales y equipos listos para escalar con criterio. Conectamos estrategia, cultura y liderazgo tecnológico.",
        stats: {
          programs: "Programas",
          online: "Online",
          grads: "Egresados",
        },
        collage: {
          box1Title: "Estrategia, cultura y ejecución",
          box1Desc: "integradas en un mismo ecosistema.",
          box2Eyebrow: "Impacto",
          box2Title: "Medible y sostenible",
        },
      },
      marquee: [
        "Talento en evolución",
        "Resultados medibles",
        "Liderazgo estratégico",
        "Aprendizaje continuo",
        "Visión digital",
      ],
      business: {
        eyebrow: "Crecimiento empresarial",
        title: "Desarrollo que alinea a las personas con los objetivos del negocio",
        desc1:
          "Aceleramos la madurez de profesionales y organizaciones integrando estrategia, cultura y dirección, impulsando decisiones más precisas y una operación enfocada en resultados reales.",
        desc2:
          "Combinamos dominio técnico con habilidades clave de comunicación y liderazgo para elevar el desempeño diario de tu equipo.",
      },
      programs: {
        eyebrow: "Arquitectura formativa",
        title: "Un método ágil pensado para agendas de alto nivel",
        items: [
          {
            n: "01",
            title: "100% Digital",
            text: "Conéctate desde cualquier lugar con acceso a plataformas modernas, contenido interactivo y sesiones acompañadas.",
          },
          {
            n: "02",
            title: "Avance Flexible",
            text: "Rutas diseñadas para integrarse a tu ritmo laboral con módulos enfocados en prioridades reales.",
          },
          {
            n: "03",
            title: "Práctica Directa",
            text: "Resuelve retos vigentes mediante dinámicas guiadas y marcos de trabajo aplicables desde el primer día.",
          },
          {
            n: "04",
            title: "Recursos Accionables",
            text: "Accede a plantillas, guías y herramientas listas para respaldar tus decisiones operativas y estratégicas.",
          },
          {
            n: "05",
            title: "Liderazgo Consciente",
            text: "Potenciamos la comunicación, la empatía y la gestión de equipos para fortalecer la colaboración interna.",
          },
          {
            n: "06",
            title: "Identidad y Propósito",
            text: "Alineamos valores y hábitos de trabajo que consolidan la cohesión y una dirección con rumbo claro.",
          },
        ],
      },
      integral: {
        eyebrow: "Formación integral",
        title: "Programas diseñados para resolver retos reales",
        desc: "Construimos rutas formativas que responden a las exigencias actuales del mercado, uniendo metodologías actualizadas con acompañamiento cercano y visión estratégica.",
        bullets: [
          "Herramientas listas para implementar en tu operación",
          "Acompañamiento experto durante todo el programa",
          "Indicadores claros conectados a tus metas diarias",
        ],
      },
      featured: {
        eyebrow: "Catálogo Vertex",
        title: "Programas destacados",
        viewAll: "Explorar todo el catálogo",
      },
      cta: {
        eyebrow: "Da el siguiente paso",
        title: "Renueva tu forma de liderar",
        desc: "Conoce programas ejecutivos creados para quienes buscan integrar estrategia de negocio, tecnología y desarrollo profesional en una sola trayectoria.",
      },
      buttons: {
        viewPrograms: "Ver programas",
        contactUs: "Contactar",
        planForYou: "Arma tu ruta",
        payRoute: "Pagar ruta",
      },
    },
    cart: {
      title: "Tu selección",
      empty: "Todavía no has agregado programas a tu carrito.",
      explore: "Explorar programas",
      selectQty: "Selecciona el número de participantes",
      addToCart: "Agregar al carrito",
      estimatedTotal: "Inversión estimada (IVA incluido):",
      subtotal: "Subtotal",
      taxes: "El IVA (16%) se calcula automáticamente al finalizar la compra.",
      checkout: "Ir a pagar",
      viewCart: "Ver carrito completo",
    },
    contact: {
      successTitle: "¡Mensaje enviado con éxito!",
      successDesc:
        "Gracias por escribirnos. Un asesor de Tecnología Vertex se pondrá en contacto contigo muy pronto.",
      sendAnother: "Enviar otra consulta",
      name: "Nombre completo",
      email: "Correo electrónico",
      subject: "Asunto (Opcional)",
      message: "Mensaje",
      send: "Enviar mensaje",
      sending: "Enviando...",
      placeholderName: "Tu nombre y apellido",
      placeholderEmail: "nombre@empresa.com",
      placeholderSubject: "¿Cómo podemos ayudarte?",
      placeholderMessage: "Cuéntanos los objetivos de tu equipo o empresa...",
    },
    customRoutePage: {
      title: "Invierte en el talento que impulsa tu crecimiento.",
      firstName: "Nombre *",
      lastName: "Apellidos *",
      email: "Correo electrónico *",
      folio: "Folio de referencia",
      amount: "Monto a pagar",
      payBtn: "Continuar al pago",
      required: "Este campo es obligatorio.",
      invalidEmail: "Ingresa un correo válido.",
      invalidAmount: "Ingresa un monto mayor a 0.",
    },
    cartPage: {
      emptyState: {
        title: "Tu carrito está vacío",
        desc: "Explora nuestros programas digitales y construye la ruta ideal para ti o tu equipo.",
        btn: "Explorar programas",
      },
      title: "Tu carrito",
      eyebrow: "Resumen de compra",
      itemsLabel: "programa(s)",
      perPerson: "/ participante",
      summary: "Resumen",
      subtotal: "Subtotal",
      tax: "IVA (16%)",
      total: "Total a pagar",
      checkoutBtn: "Finalizar compra",
      continueBtn: "Seguir explorando",
      secure: "Pago seguro cifrado · Moneda: MXN",
    },
    checkoutPage: {
      title: "Finalizar compra",
      back: "Volver al carrito",
      success: {
        title: "¡Compra confirmada!",
        desc: "Tu pedido quedó registrado correctamente. En breve recibirás un correo con los detalles y el acceso a tus programas.",
        btnExplore: "Ver más programas",
        btnHome: "Ir al inicio",
      },
      empty: {
        title: "No hay artículos por pagar",
        desc: "Agrega al menos un programa a tu carrito antes de continuar.",
        btn: "Explorar programas",
      },
      billing: {
        title: "Datos de facturación",
        firstName: "Nombre *",
        lastName: "Apellidos *",
        country: "País / Región *",
        street: "Dirección *",
        streetPlaceholder: "Calle y número exterior / interior",
        suburbPlaceholder: "Colonia, departamento o referencia (opcional)",
        city: "Ciudad *",
        state: "Estado *",
        zip: "Código postal *",
        phone: "Teléfono (opcional)",
        email: "Correo electrónico *",
      },
      additional: {
        title: "Notas adicionales",
        notes: "Observaciones del pedido (opcional)",
        notesPlaceholder:
          "Agrega detalles útiles para facturación, acceso o seguimiento...",
      },
      summary: {
        title: "Tu pedido",
        product: "Programa",
        subtotal: "Subtotal",
        tax: "IVA",
        total: "Total",
        cardLabel: "Tarjeta de crédito o débito",
        paymentInfo: "Información de pago",
        cardHolder: "Titular de la tarjeta",
        cardNumber: "Número de tarjeta",
        expiry: "Vencimiento",
        cvc: "CVV",
        privacyNotice:
          "Tus datos se utilizan únicamente para procesar tu orden y brindarte soporte, conforme a nuestro Aviso de Privacidad.",
        payBtn: "Confirmar y pagar",
        processing: "Procesando...",
      },
    },
    contactPage: {
      hero: {
        eyebrow: "Contacto",
        title: "Hablemos de tu equipo",
        crumb: "Contacto",
        desc: "¿Listo para elevar el desempeño de tu organización? Escríbenos y diseñemos una ruta a la medida.",
      },
      formTitle: "Envíanos tu consulta",
      formEyebrow: "Formulario directo",
      info: {
        email: "Correo electrónico",
        phone: "Teléfono",
        address: "Ubicación",
      },
    },
    aboutPage: {
      hero: {
        eyebrow: "Quiénes somos",
        title: "Tecnología Vertex",
        crumb: "Nosotros",
        desc: "Conoce la visión detrás de Tecnología Vertex y cómo combinamos estrategia, cultura y herramientas digitales para impulsar la formación ejecutiva.",
      },
      welcome: {
        eyebrow: "Nuestra visión",
        title: "Aprendizaje ágil, impacto medible",
        desc1:
          "Bienvenido a Tecnología Vertex. Acompañamos a profesionales y empresas en su transformación mediante programas que fortalecen el liderazgo, la claridad estratégica y la ejecución.",
        desc2:
          "Creemos en una capacitación práctica que se refleja en mejores decisiones y equipos más sólidos.",
        badgeEyebrow: "Ecosistema Vertex",
        badgeTitle: "Dirección de Formación Ejecutiva",
      },
      compass: {
        eyebrow: "Nuestra base",
        title: "Principios que guían cada programa",
        mission: "Misión",
        missionDesc:
          "Diseñar experiencias formativas dinámicas y aplicables que fortalezcan el liderazgo y la productividad, impulsando a personas y organizaciones hacia un crecimiento sostenible.",
        vision: "Visión",
        visionDesc:
          "Consolidarnos como un referente en formación ejecutiva digital, preparando líderes estratégicos capaces de adaptarse e innovar en entornos cambiantes.",
        values: "Valores",
        valuesList: [
          "Rigor y excelencia en cada contenido",
          "Liderazgo cercano y con propósito",
          "Enfoque práctico orientado a resultados",
          "Colaboración y mentalidad digital",
          "Mejora continua e innovación constante",
        ],
      },
      cta: {
        eyebrow: "Comienza hoy",
        title: "Descubre nuestros programas",
        desc: "Explora rutas actualizadas para fortalecer tu perfil directivo, tu visión estratégica y el rendimiento de tu equipo.",
        btn: "Explorar catálogo",
      },
    },
    productPage: {
      breadcrumb: "Programas",
      detail: {
        ideal: "Dirigido a",
        includes: "Incluye",
        modality: "Modalidad",
        duration: "Duración",
      },
      related: {
        title: "Programas relacionados",
        viewAll: "Ver todos",
      },
      taxNote: "MXN / participante + IVA",
    },
    servicesPage: {
      hero: {
        eyebrow: "Catálogo completo",
        title: "Programas",
        crumb: "Programas",
        desc: "Recorre nuestra oferta de capacitación digital diseñada para desarrollar habilidades clave y acelerar el crecimiento de tu organización.",
      },
      countLabel: "programas disponibles",
      taxNote: "Precios en MXN · IVA calculado al pagar",
    },
    product: {
      added: "Agregado al carrito",
      view: "Ver",
      currency: "MXN +IVA",
      viewMore: "Ver detalles",
    },
    footer: {
      tagline: "Estrategia y formación con impacto real",
      desc: "Colaboramos con tu equipo para convertir el aprendizaje digital en decisiones claras, procesos ágiles y resultados sostenibles.",
      contactBtn: "Contáctanos",
      phone: "Teléfono",
      email: "Correo",
      address: "Dirección",
      addressText:
        "Torcuato Tasso No. 245 Piso 4, Despacho 401, Col. Polanco V Sección, Miguel Hidalgo, C.P. 11560, CDMX",
      rights: "© 2025 Tecnología Vertex. Todos los derechos reservados.",
      legal: {
        privacy: "Aviso de Privacidad",
        terms: "Términos y condiciones",
        refund: "Política de devoluciones y reembolsos",
      },
    },
    legal: {
      terminos: {
        title: "Términos y condiciones",
        sections: [
          {
            title: "ACEPTACIÓN DE LOS TÉRMINOS",
            content:
              "El presente documento establece los Términos y Condiciones bajo los cuales los usuarios pueden acceder y utilizar el sitio web tecnologiavertex.com (en adelante, el “Sitio”) y los servicios ofrecidos por HOFFI LEARNING S.A. DE C.V. (TECNOLOGÍA VERTEX) (en adelante, “TECNOLOGÍA VERTEX”).\n\nAl acceder, navegar o realizar cualquier compra dentro del Sitio, el usuario declara haber leído, comprendido y aceptado estos Términos y Condiciones, así como el Aviso de Privacidad publicado en el mismo sitio. En caso de no estar de acuerdo con cualquiera de las disposiciones aquí contenidas, deberá abstenerse de utilizar el Sitio o los servicios ofrecidos.",
          },
          {
            title: "IDENTIDAD DEL PRESTADOR DEL SERVICIO",
            content:
              "Razón social: HOFFI LEARNING S.A. DE C.V.\nDomicilio: Torcuato Tasso 245 Piso 4 Despacho 401, Col. Polanco V Sección, Miguel Hidalgo, C.P. 11560, Ciudad de México\nCorreo electrónico de contacto: administracion@tecnologiavertex.com\nSitio web: tecnologiavertex.com",
          },
          {
            title: "DESCRIPCIÓN DE LOS SERVICIOS",
            content:
              "TECNOLOGÍA VERTEX ofrece cursos, talleres, diplomados y servicios de capacitación en línea, con acceso a materiales audiovisuales, ejercicios, foros de discusión y sesiones interactivas, según el programa seleccionado.\n\nLos contenidos se ofrecen en modalidad 100% digital, sin entrega física de materiales, y están destinados a personas mayores de edad o empresas que buscan formación profesional en áreas de negocios, liderazgo, marketing, recursos humanos y temas relacionados.",
          },
          {
            title: "REGISTRO Y CUENTAS DE USUARIO",
            content:
              "Para acceder a determinados servicios o contenidos, el usuario deberá registrarse y crear una cuenta personal, proporcionando datos veraces, completos y actualizados.\n\nEl usuario será responsable del uso confidencial de sus credenciales de acceso (correo electrónico y contraseña), comprometiéndose a no compartirlas con terceros.\n\nTECNOLOGÍA VERTEX no será responsable por el uso indebido derivado del manejo inadecuado de las credenciales por parte del usuario.\n\nTECNOLOGÍA VERTEX se reserva el derecho de suspender o cancelar cuentas que infrinjan estos Términos, o que presenten actividad fraudulenta, abusiva o contraria a las buenas prácticas.",
          },
          {
            title: "PRECIOS Y FORMAS DE PAGO",
            content:
              "Todos los precios publicados en el Sitio están expresados en pesos mexicanos (MXN) y se desglosa el Impuesto al Valor Agregado (IVA) correspondiente al finalizar la compra, salvo que se indique lo contrario.\n\nLos pagos se realizan únicamente mediante tarjeta de crédito o débito, a través de las pasarelas de pago seguras habilitadas en el Sitio.\n\nTECNOLOGÍA VERTEX no almacena datos completos de tarjetas; el procesamiento es realizado directamente por proveedores de pago certificados conforme a los estándares PCI-DSS.\n\nEl pago total debe completarse antes de otorgar acceso al curso o servicio adquirido.\n\nUna vez confirmado el pago, el usuario recibirá un correo de confirmación y acceso con las instrucciones correspondientes.",
          },
          {
            title: "ACCESO A LOS CURSOS Y VIGENCIA",
            content:
              "El acceso a los cursos y materiales digitales estará disponible durante el plazo determinado en cada programa o plan adquirido.\n\nUna vez vencido el plazo, el acceso podrá deshabilitarse automáticamente, salvo que el usuario adquiera una extensión o servicio adicional.",
          },
          {
            title: "PROPIEDAD INTELECTUAL",
            content:
              "Todo el contenido del Sitio —incluyendo videos, textos, imágenes, audios, logotipos, materiales descargables, interfaces, estructuras y códigos— es propiedad exclusiva de TECNOLOGÍA VERTEX o de sus licenciantes, y se encuentra protegido por la legislación mexicana e internacional en materia de derechos de autor y propiedad industrial.\n\nEl usuario se compromete a:\n• No copiar, distribuir, reproducir o compartir el contenido con terceros.\n• No grabar, descargar ni publicar los materiales en otras plataformas.\n• No usar los contenidos con fines comerciales, salvo autorización expresa y por escrito de TECNOLOGÍA VERTEX.\n\nEl incumplimiento de esta cláusula podrá dar lugar a acciones legales civiles y/o penales conforme a la ley aplicable.",
          },
          {
            title: "USO ADECUADO DE LOS SERVICIOS",
            content:
              "El usuario se obliga a utilizar el Sitio y los servicios de forma lícita, ética y conforme a los presentes Términos.\n\nQueda estrictamente prohibido:\n• Suplantar identidades o registrar cuentas falsas.\n• Intentar vulnerar la seguridad o funcionamiento del Sitio.\n• Utilizar los servicios para actividades fraudulentas, ilegales o que afecten a terceros.\n\nTECNOLOGÍA VERTEX podrá suspender o dar de baja la cuenta del usuario sin previo aviso si detecta cualquiera de estas conductas.",
          },
          {
            title: "POLÍTICA DE CANCELACIÓN Y REEMBOLSO",
            content:
              "El usuario podrá solicitar reembolso únicamente conforme a la Política de Reembolsos publicada en el Sitio, la cual forma parte integrante de estos Términos y Condiciones.",
          },
          {
            title: "RESPONSABILIDAD Y LIMITACIÓN DE GARANTÍAS",
            content:
              "TECNOLOGÍA VERTEX no garantiza que los servicios estén libres de interrupciones o errores, aunque realiza esfuerzos razonables para mantener la disponibilidad y calidad de la plataforma.\n\nLos cursos y materiales se ofrecen “tal cual” y no sustituyen asesorías profesionales o consultorías personalizadas. TECNOLOGÍA VERTEX no será responsable por decisiones o acciones que los usuarios tomen basadas en los contenidos ofrecidos.",
          },
          {
            title: "CONFIDENCIALIDAD Y PROTECCIÓN DE DATOS",
            content:
              "TECNOLOGÍA VERTEX tratará toda la información personal conforme a lo establecido en su Aviso de Privacidad, disponible en tecnologiavertex.com/privacidad.",
          },
          {
            title: "MODIFICACIONES",
            content:
              "TECNOLOGÍA VERTEX se reserva el derecho de modificar en cualquier momento estos Términos y Condiciones, así como los precios o características de los servicios, sin previo aviso.",
          },
          {
            title: "LEGISLACIÓN Y JURISDICCIÓN APLICABLE",
            content:
              "Estos Términos y Condiciones se rigen por las leyes de los Estados Unidos Mexicanos, y cualquier controversia será sometida a los tribunales competentes de la Ciudad de México.",
          },
          {
            title: "CONTACTO",
            content:
              "Para aclaraciones, soporte o dudas sobre estos Términos, puede comunicarse al correo electrónico administracion@tecnologiavertex.com o utilizar los medios de contacto disponibles en el Sitio.",
          },
        ],
      },
      reembolsos: {
        title: "Política de devoluciones y reembolsos",
        subtitle: "HOFFI LEARNING S.A. DE C.V. (TECNOLOGÍA VERTEX)",
        sections: [
          {
            title: "INTRODUCCIÓN",
            content:
              "La presente Política tiene como finalidad establecer los términos y condiciones bajo los cuales los usuarios podrán solicitar reembolsos o cancelaciones de pagos realizados por los cursos, talleres, diplomados o servicios de capacitación en línea adquiridos a través del sitio web tecnologiavertex.com, propiedad de HOFFI LEARNING S.A. DE C.V. (TECNOLOGÍA VERTEX).\n\nAl realizar una compra en el Sitio, el usuario declara haber leído y aceptado tanto esta Política de Reembolsos como los Términos y Condiciones y el Aviso de Privacidad.",
          },
          {
            title: "NATURALEZA DE LOS SERVICIOS",
            content:
              "Los servicios ofrecidos por TECNOLOGÍA VERTEX son intangibles, personalizados y de entrega digital inmediata, al tratarse de acceso a cursos, materiales audiovisuales y recursos educativos en línea.",
          },
          {
            title: "SUPUESTOS EN LOS QUE PROCEDERÁ EL REEMBOLSO",
            content:
              "TECNOLOGÍA VERTEX podrá autorizar un reembolso únicamente en los siguientes casos:\n• Cuando el cargo se haya efectuado de manera duplicada por error del sistema o de la pasarela de pago.\n• Cuando el usuario no haya recibido el acceso al curso dentro de las 48 horas hábiles posteriores a la confirmación del pago, siempre que el retraso sea atribuible a TECNOLOGÍA VERTEX.\n• Cuando exista un error imputable a la empresa en la descripción del servicio adquirido (por ejemplo, curso incorrecto o paquete distinto al contratado).\n• Cuando, por causas imputables a TECNOLOGÍA VERTEX, el curso o programa no pueda impartirse o sea cancelado definitivamente.\n\nEn cualquiera de estos casos, el usuario deberá solicitar el reembolso conforme al procedimiento establecido en el punto siguiente.",
          },
          {
            title: "PROCEDIMIENTO PARA SOLICITAR UN REEMBOLSO",
            content:
              "Para tramitar una solicitud de reembolso, el usuario deberá enviar un correo electrónico a administracion@tecnologiavertex.com con el asunto “Solicitud de reembolso”, incluyendo la siguiente información:\n• Nombre completo del titular de la compra.\n• Correo electrónico con el que se realizó la compra.\n• Comprobante de pago (captura o recibo).\n• Descripción clara del motivo de la solicitud.\n• Fecha de compra y nombre del curso o servicio.\n\nTECNOLOGÍA VERTEX revisará cada caso de manera individual y responderá por correo electrónico dentro de un plazo máximo de 10 (diez) días hábiles contados a partir de la recepción de la solicitud.\n\nSi la solicitud es procedente, el reembolso se realizará mediante el mismo método de pago utilizado en la compra, a la tarjeta de crédito o débito correspondiente, y estará sujeto a los tiempos de procesamiento del banco emisor, que pueden variar entre 5 y 15 días hábiles posteriores a la confirmación de TECNOLOGÍA VERTEX.",
          },
          {
            title: "SUPUESTOS EN LOS QUE NO PROCEDERÁ EL REEMBOLSO",
            content:
              "No se realizarán reembolsos en los siguientes casos:\n• Cuando el usuario haya accedido parcial o totalmente al contenido digital del curso, taller o diplomado.\n• Cuando la solicitud se base en inconformidad con la metodología, estilo o resultados del curso, al tratarse de experiencias subjetivas.\n• Cuando el curso haya sido adquirido a través de promociones, cupones o descuentos especiales.\n• Cuando la solicitud se presente fuera del plazo o sin la información requerida.\n• Por fallas técnicas atribuibles al dispositivo, conexión a internet o software del usuario.",
          },
          {
            title: "CANCELACIONES",
            content:
              "En caso de que el usuario desee cancelar su compra antes de acceder al contenido del curso, podrá solicitar la cancelación dentro de las primeras 24 horas posteriores al pago, siempre que el acceso no haya sido activado.\n\nEl proceso de cancelación deberá solicitarse por correo a administracion@tecnologiavertex.com y una vez verificada la elegibilidad, se procederá al reembolso bajo los mismos plazos establecidos en el punto PROCEDIMIENTO PARA SOLICITAR UN REEMBOLSO.",
          },
          {
            title: "MODIFICACIONES Y SUSPENSIONES DE SERVICIOS",
            content:
              "TECNOLOGÍA VERTEX se reserva el derecho de modificar la estructura, duración o materiales de los cursos ofrecidos, siempre que dichas modificaciones no afecten de manera sustancial los objetivos de aprendizaje del usuario.",
          },
          {
            title: "CONTACTO",
            content:
              "Para cualquier duda, aclaración o solicitud relacionada con esta Política de Reembolsos, el usuario puede comunicarse al correo electrónico administracion@tecnologiavertex.com o a través de los medios de contacto disponibles en el sitio web tecnologiavertex.com.",
          },
          {
            title: "ACEPTACIÓN",
            content:
              "Al realizar una compra o registrarse en el Sitio, el usuario reconoce haber leído, comprendido y aceptado expresamente los términos establecidos en esta Política de Reembolsos.",
          },
        ],
      },
      privacidad: {
        title: "Política de privacidad",
        subtitle: "HOFFI LEARNING S.A. DE C.V. (Tecnología Vertex)",
        sections: [
          {
            title: "IDENTIDAD Y DOMICILIO DEL RESPONSABLE",
            content:
              "HOFFI LEARNING S.A. DE C.V. (en adelante, “Tecnología Vertex”), con domicilio en Torcuato Tasso 245 Piso 4 Despacho 401, Col. Polanco V Sección, Miguel Hidalgo, C.P. 11560, Ciudad de México es responsable del tratamiento, uso y protección de los datos personales que recaba de sus clientes, usuarios y visitantes de su sitio web tecnologiavertex.com.\n\nPara cualquier asunto relacionado con el tratamiento de sus datos personales, podrá comunicarse al correo electrónico administracion@tecnologiavertex.com",
          },
          {
            title: "DATOS PERSONALES QUE SE RECABAN",
            content:
              "Tecnología Vertex podrá recopilar los siguientes datos personales de manera directa o indirecta, cuando usted:\n• Visita el sitio web o utiliza nuestros formularios de contacto.\n• Se registra para adquirir cursos, talleres o diplomados en línea.\n• Realiza pagos a través de las plataformas habilitadas.\n• Solicita información o soporte técnico.\n\nDatos recabados:\n• Nombre completo.\n• Correo electrónico.\n• Teléfono de contacto.\n• Domicilio fiscal (en caso de requerir factura).\n• Datos de facturación (RFC, razón social).\n• Datos financieros limitados (banco emisor y tipo de tarjeta).\n\nTecnología Vertex no almacena ni procesa directamente datos completos de tarjetas de crédito o débito; el procesamiento se realiza a través de pasarelas de pago certificadas y seguras.",
          },
          {
            title: "FINALIDADES DEL TRATAMIENTO DE LOS DATOS PERSONALES",
            content:
              "Los datos personales recabados se utilizarán para las siguientes finalidades primarias:\n• Registrar y administrar su acceso a los cursos, talleres o diplomados ofrecidos por Tecnología Vertex.\n• Gestionar pagos, facturación y emisión de comprobantes fiscales digitales.\n• Brindar soporte técnico, atención al cliente y seguimiento académico.\n• Cumplir con obligaciones derivadas de la contratación de servicios y cursos.\n• Enviar notificaciones relacionadas con su cuenta o servicios contratados.\n\nY para las siguientes finalidades secundarias, que no son necesarias para la prestación del servicio, pero permiten brindarle una mejor experiencia:\n• Envío de información promocional sobre nuevos cursos, descuentos y eventos.\n• Evaluación de calidad y satisfacción del servicio.\n• Realización de encuestas o análisis de mercado.\n• Estadísticas internas y mejora de la experiencia del usuario.\n\nEn caso de que no desee que sus datos se utilicen para fines secundarios, puede manifestarlo enviando un correo a administracion@tecnologiavertex.com con el asunto “Negativa de tratamiento para finalidades secundarias”.",
          },
          {
            title: "USO DE COOKIES Y TECNOLOGÍAS SIMILARES",
            content:
              "Tecnología Vertex utiliza cookies, web beacons y otras tecnologías de rastreo para mejorar su experiencia en el sitio web, analizar tráfico y personalizar contenido.\n\nLas cookies pueden recopilar información como:\n• Dirección IP.\n• Tipo de navegador y dispositivo.\n• Páginas visitadas dentro del sitio.\n• Duración de la visita.\n\nUsted puede desactivar o eliminar las cookies desde la configuración de su navegador; sin embargo, hacerlo podría afectar algunas funciones del sitio.",
          },
          {
            title: "TRANSFERENCIA DE DATOS PERSONALES",
            content:
              "Tecnología Vertex podrá compartir sus datos personales con terceros nacionales o extranjeros en los siguientes casos:\n• Autoridades fiscales o administrativas (cuando la ley así lo requiera).\n• Proveedores de servicios de hospedaje web, correo electrónico o herramientas digitales, necesarios para la operación del sitio.\n\nEn todos los casos, se adoptarán las medidas de seguridad necesarias para garantizar que los terceros traten los datos conforme a la LFPDPPP y este Aviso de Privacidad.",
          },
          {
            title: "MEDIDAS DE SEGURIDAD",
            content:
              "Tecnología Vertex aplica medidas administrativas, técnicas y físicas de seguridad con el propósito de garantizar la integridad, confidencialidad y disponibilidad de los datos personales bajo su resguardo, previniendo cualquier daño, pérdida, alteración, destrucción o uso, acceso o tratamiento no autorizado.\n\nEstas medidas se implementan conforme a los principios y obligaciones establecidos por la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y su Reglamento, e incluyen, de manera enunciativa más no limitativa, las siguientes acciones:\n\nMedidas Administrativas\n• Establecimiento de políticas internas de privacidad y confidencialidad, aplicables a todo el personal que interviene en el tratamiento de datos personales.\n• Capacitación y sensibilización periódica del personal sobre el manejo responsable de la información.\n• Acuerdos de confidencialidad con empleados, proveedores y terceros con acceso a la información.\n• Procedimientos internos para la gestión de incidentes de seguridad.\n\nMedidas Técnicas\n• Conexiones seguras (SSL) en todo el sitio web.\n• Cifrado de contraseñas y datos sensibles.\n• Control de acceso electrónico mediante autenticación.\n• Monitoreo y auditorías periódicas de seguridad.\n• Copias de seguridad cifradas de la información esencial.\n\nMedidas Físicas\n• Restricción de acceso físico a instalaciones y servidores.\n• Almacenamiento seguro de documentos físicos.\n• Protección y respaldo contra siniestros.\n\nSupervisión y Mejora Continua\nTecnología Vertex mantiene un proceso de evaluación y mejora continua de sus medidas de seguridad, notificando al titular en caso de incidentes significativos conforme a la LFPDPPP.",
          },
          {
            title: "DERECHOS ARCO (ACCESO, RECTIFICACIÓN, CANCELACIÓN Y OPOSICIÓN)",
            content:
              "Usted tiene derecho a acceder a sus datos personales, rectificarlos si son incorrectos, cancelarlos cuando considere que ya no son necesarios u oponerse a su tratamiento para fines específicos.\n\nPara ejercer sus derechos ARCO, deberá enviar un correo electrónico a administracion@tecnologiavertex.com con:\n• Nombre completo y medio de contacto.\n• Descripción clara de la solicitud.\n• Documentos que acrediten su identidad o representación legal.\n\nEl área correspondiente atenderá su solicitud en un plazo máximo de 20 días hábiles contados a partir de su recepción.",
          },
          {
            title: "LIMITACIÓN Y REVOCACIÓN DEL CONSENTIMIENTO",
            content:
              "En cualquier momento, usted puede revocar su consentimiento para el tratamiento de sus datos personales enviando su solicitud a administracion@tecnologiavertex.com, indicando expresamente qué uso desea revocar.\n\nAsimismo, puede limitar el uso o divulgación de sus datos registrándose en el listado de exclusión interno de Tecnología Vertex.",
          },
          {
            title: "CONSERVACIÓN Y PLAZOS DE LOS DATOS",
            content:
              "Los datos personales serán conservados durante el tiempo necesario para cumplir con las finalidades señaladas o mientras exista relación contractual.\n\nEn caso de usuarios inscritos en cursos o diplomados, la información se conservará por el plazo administrativo y legal correspondiente después de concluido el curso.",
          },
          {
            title: "CAMBIOS AL AVISO DE PRIVACIDAD",
            content:
              "Tecnología Vertex se reserva el derecho de modificar o actualizar este Aviso de Privacidad para reflejar cambios legales, técnicos o comerciales.\n\nLas modificaciones serán publicadas en tecnologiavertex.com/privacidad y entrarán en vigor a partir de su publicación.",
          },
          {
            title: "ACEPTACIÓN",
            content:
              "Al utilizar el sitio web y/o adquirir cualquiera de los servicios ofrecidos por Tecnología Vertex, usted manifiesta haber leído, entendido y aceptado los términos de este Aviso de Privacidad.",
          },
        ],
      },
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Programs",
      contact: "Contact",
      plan: "Build your path",
      announcement:
        "Executive digital training · Instant access · Billing in MXN",
    },
    home: {
      hero: {
        eyebrow: "Executive digital training",
        titleLine1: "Empowering minds",
        titleLine2: "that ",
        titleHighlight: "transform",
        titleLine3: "organizations",
        desc: "We craft agile learning experiences for professionals and teams ready to scale with clarity. Connecting strategy, culture, and digital leadership.",
        stats: {
          programs: "Programs",
          online: "Online",
          grads: "Graduates",
        },
        collage: {
          box1Title: "Strategy, culture, and execution",
          box1Desc: "integrated into one ecosystem.",
          box2Eyebrow: "Impact",
          box2Title: "Measurable and lasting",
        },
      },
      marquee: [
        "Talent in evolution",
        "Measurable results",
        "Strategic leadership",
        "Continuous learning",
        "Digital vision",
      ],
      business: {
        eyebrow: "Business growth",
        title: "Development that aligns people with business objectives",
        desc1:
          "We accelerate the maturity of professionals and organizations by uniting strategy, culture, and direction, driving sharper decisions and results-oriented operations.",
        desc2:
          "We combine technical mastery with key communication and leadership skills to elevate your team's daily performance.",
      },
      programs: {
        eyebrow: "Learning architecture",
        title: "An agile method built for demanding schedules",
        items: [
          {
            n: "01",
            title: "100% Digital",
            text: "Connect from anywhere with modern platforms, interactive content, and guided sessions.",
          },
          {
            n: "02",
            title: "Flexible Pace",
            text: "Paths built to fit your work rhythm with modules focused on real priorities.",
          },
          {
            n: "03",
            title: "Hands-On Practice",
            text: "Tackle current challenges through guided dynamics and frameworks applicable from day one.",
          },
          {
            n: "04",
            title: "Actionable Resources",
            text: "Access templates, guides, and tools ready to support operational and strategic decisions.",
          },
          {
            n: "05",
            title: "Conscious Leadership",
            text: "We strengthen communication, empathy, and team management to boost internal collaboration.",
          },
          {
            n: "06",
            title: "Identity & Purpose",
            text: "We align values and work habits that reinforce cohesion and clear direction.",
          },
        ],
      },
      integral: {
        eyebrow: "Comprehensive training",
        title: "Programs built to solve real challenges",
        desc: "We design learning paths addressing today's market demands, blending updated methodologies with close mentoring and strategic vision.",
        bullets: [
          "Ready-to-deploy tools for your daily operations",
          "Expert guidance throughout the entire program",
          "Clear metrics aligned with your daily goals",
        ],
      },
      featured: {
        eyebrow: "Vertex Catalog",
        title: "Featured programs",
        viewAll: "Explore full catalog",
      },
      cta: {
        eyebrow: "Take the next step",
        title: "Upgrade the way you lead",
        desc: "Discover executive programs created for leaders who want to combine business strategy, technology, and professional growth in one path.",
      },
      buttons: {
        viewPrograms: "View programs",
        contactUs: "Contact us",
        planForYou: "Build your path",
        payRoute: "Pay route",
      },
    },
    cart: {
      title: "Your selection",
      empty: "You haven't added any programs to your cart yet.",
      explore: "Explore programs",
      selectQty: "Select number of participants",
      addToCart: "Add to cart",
      estimatedTotal: "Estimated investment (VAT included):",
      subtotal: "Subtotal",
      taxes: "VAT (16%) is automatically calculated at checkout.",
      checkout: "Proceed to checkout",
      viewCart: "View full cart",
    },
    contact: {
      successTitle: "Message sent successfully!",
      successDesc:
        "Thank you for reaching out. A Tecnología Vertex advisor will get back to you shortly.",
      sendAnother: "Send another inquiry",
      name: "Full name",
      email: "Email address",
      subject: "Subject (Optional)",
      message: "Message",
      send: "Send message",
      sending: "Sending...",
      placeholderName: "Your full name",
      placeholderEmail: "name@company.com",
      placeholderSubject: "How can we help?",
      placeholderMessage: "Tell us about your team or organization's goals...",
    },
    customRoutePage: {
      title: "Invest in the talent driving your growth.",
      firstName: "First Name *",
      lastName: "Last Name *",
      email: "Email address *",
      folio: "Reference folio",
      amount: "Amount",
      payBtn: "Proceed to payment",
      required: "This field is required.",
      invalidEmail: "Enter a valid email.",
      invalidAmount: "Enter an amount greater than 0.",
    },
    cartPage: {
      emptyState: {
        title: "Your cart is empty",
        desc: "Explore our digital programs and build the right learning path for you or your team.",
        btn: "Explore programs",
      },
      title: "Your cart",
      eyebrow: "Order summary",
      itemsLabel: "program(s)",
      perPerson: "/ participant",
      summary: "Summary",
      subtotal: "Subtotal",
      tax: "VAT (16%)",
      total: "Total due",
      checkoutBtn: "Complete purchase",
      continueBtn: "Keep browsing",
      secure: "Encrypted checkout · Currency: MXN",
    },
    checkoutPage: {
      title: "Complete purchase",
      back: "Back to cart",
      success: {
        title: "Purchase confirmed!",
        desc: "Your order has been registered. You'll soon receive an email with details and access to your programs.",
        btnExplore: "Browse more programs",
        btnHome: "Go home",
      },
      empty: {
        title: "Nothing to pay",
        desc: "Add at least one program to your cart before proceeding.",
        btn: "Explore programs",
      },
      billing: {
        title: "Billing details",
        firstName: "First Name *",
        lastName: "Last Name *",
        country: "Country / Region *",
        street: "Street address *",
        streetPlaceholder: "Street and building number",
        suburbPlaceholder: "Neighborhood, suite, or reference (optional)",
        city: "City *",
        state: "State *",
        zip: "ZIP / Postal Code *",
        phone: "Phone (optional)",
        email: "Email address *",
      },
      additional: {
        title: "Additional notes",
        notes: "Order notes (optional)",
        notesPlaceholder:
          "Add helpful details for billing, access, or follow-up...",
      },
      summary: {
        title: "Your order",
        product: "Program",
        subtotal: "Subtotal",
        tax: "VAT",
        total: "Total",
        cardLabel: "Credit or debit card",
        paymentInfo: "Payment information",
        cardHolder: "Cardholder name",
        cardNumber: "Card number",
        expiry: "Expiration date",
        cvc: "CVV",
        privacyNotice:
          "Your personal data is only used to process your order and provide support, as described in our Privacy Policy.",
        payBtn: "Confirm and pay",
        processing: "Processing...",
      },
    },
    contactPage: {
      hero: {
        eyebrow: "Contact",
        title: "Let's talk about your team",
        crumb: "Contact",
        desc: "Ready to elevate your organization's performance? Write to us and let's design a tailored route.",
      },
      formTitle: "Send us your inquiry",
      formEyebrow: "Direct form",
      info: {
        email: "Email",
        phone: "Phone",
        address: "Location",
      },
    },
    aboutPage: {
      hero: {
        eyebrow: "About us",
        title: "Tecnología Vertex",
        crumb: "About",
        desc: "Discover the vision behind Tecnología Vertex and how we combine strategy, culture, and digital tools to drive executive training.",
      },
      welcome: {
        eyebrow: "Our vision",
        title: "Agile learning, measurable impact",
        desc1:
          "Welcome to Tecnología Vertex. We support professionals and companies in their transformation through programs that strengthen leadership, strategic clarity, and execution.",
        desc2:
          "We believe in practical training reflected in sharper decisions and stronger teams.",
        badgeEyebrow: "Vertex Ecosystem",
        badgeTitle: "Executive Training Direction",
      },
      compass: {
        eyebrow: "Our foundation",
        title: "Principles behind every program",
        mission: "Mission",
        missionDesc:
          "Design dynamic, applicable learning experiences that strengthen leadership and productivity, guiding people and organizations toward sustainable growth.",
        vision: "Vision",
        visionDesc:
          "Become a benchmark in digital executive training, preparing strategic leaders ready to adapt and innovate in changing environments.",
        values: "Values",
        valuesList: [
          "Rigor and excellence in every module",
          "Close, purposeful leadership",
          "Practical, results-driven focus",
          "Collaboration and digital mindset",
          "Continuous improvement and innovation",
        ],
      },
      cta: {
        eyebrow: "Start today",
        title: "Explore our programs",
        desc: "Discover updated paths to reinforce your executive profile, strategic vision, and team performance.",
        btn: "Explore catalog",
      },
    },
    productPage: {
      breadcrumb: "Programs",
      detail: {
        ideal: "Designed for",
        includes: "Includes",
        modality: "Format",
        duration: "Duration",
      },
      related: {
        title: "Related programs",
        viewAll: "View all",
      },
      taxNote: "MXN / participant + VAT",
    },
    servicesPage: {
      hero: {
        eyebrow: "Full catalog",
        title: "Programs",
        crumb: "Programs",
        desc: "Browse our digital training portfolio created to build essential capabilities and accelerate organizational growth.",
      },
      countLabel: "available programs",
      taxNote: "Prices in MXN · VAT calculated at checkout",
    },
    product: {
      added: "Added to cart",
      view: "View",
      currency: "MXN +VAT",
      viewMore: "View details",
    },
    footer: {
      tagline: "Strategy and training with real impact",
      desc: "We partner with your team to turn digital learning into clearer decisions, agile processes, and sustainable results.",
      contactBtn: "Contact us",
      phone: "Phone",
      email: "Email",
      address: "Address",
      addressText:
        "Torcuato Tasso No. 245 Floor 4, Office 401, Col. Polanco V Section, Miguel Hidalgo, C.P. 11560, CDMX",
      rights: "© 2025 Tecnología Vertex. All rights reserved.",
      legal: {
        privacy: "Privacy Policy",
        terms: "Terms & Conditions",
        refund: "Refund Policy",
      },
    },
    legal: {
      terminos: {
        title: "Terms and conditions",
        sections: [
          {
            title: "ACCEPTANCE OF TERMS",
            content:
              "This document establishes the Terms and Conditions under which users may access and use the tecnologiavertex.com website (hereinafter, the “Site”) and the services offered by HOFFI LEARNING S.A. DE C.V. (TECNOLOGÍA VERTEX).\n\nBy accessing, browsing, or making any purchase within the Site, the user declares to have read, understood, and accepted these Terms and Conditions, as well as the Privacy Policy published on the same site.",
          },
          {
            title: "IDENTITY OF THE SERVICE PROVIDER",
            content:
              "Company name: HOFFI LEARNING S.A. DE C.V.\nAddress: Torcuato Tasso 245 Floor 4 Office 401, Col. Polanco V Section, Miguel Hidalgo, C.P. 11560, Mexico City\nContact email: administracion@tecnologiavertex.com\nWebsite: tecnologiavertex.com",
          },
          {
            title: "DESCRIPTION OF SERVICES",
            content:
              "TECNOLOGÍA VERTEX offers online courses, workshops, diploma programs, and training services, with access to audiovisual materials, exercises, discussion forums, and interactive sessions, depending on the selected program.\n\nAll content is delivered 100% digitally, with no physical materials shipped.",
          },
          {
            title: "REGISTRATION AND USER ACCOUNTS",
            content:
              "To access certain services or content, the user must provide truthful, complete, and updated information.\n\nThe user is responsible for keeping access credentials confidential and agrees not to share them with third parties.",
          },
          {
            title: "PRICES AND PAYMENT METHODS",
            content:
              "All prices published on the Site are expressed in Mexican pesos (MXN) with applicable Value Added Tax (VAT) calculated at checkout unless stated otherwise.\n\nPayments are processed securely via certified PCI-DSS gateways; TECNOLOGÍA VERTEX does not store complete card details.",
          },
          {
            title: "ACCESS TO COURSES AND VALIDITY",
            content:
              "Access to courses and digital materials remains available for the period specified in each acquired program or plan.",
          },
          {
            title: "INTELLECTUAL PROPERTY",
            content:
              "All Site content — including videos, texts, images, audio, logos, downloadable materials, interfaces, structures, and code — belongs exclusively to TECNOLOGÍA VERTEX or its licensors and is protected under applicable copyright and industrial property laws.",
          },
          {
            title: "PROPER USE OF SERVICES",
            content:
              "Users agree to use the Site lawfully and ethically. Impersonation, unauthorized access attempts, or fraudulent activity are strictly prohibited.",
          },
          {
            title: "CANCELLATION AND REFUND POLICY",
            content:
              "Refunds may only be requested in accordance with the Refund Policy published on this Site.",
          },
          {
            title: "LIABILITY AND LIMITATION OF WARRANTIES",
            content:
              "TECNOLOGÍA VERTEX makes reasonable efforts to maintain platform availability. Courses are provided “as is” and do not replace personalized consulting.",
          },
          {
            title: "CONFIDENTIALITY AND DATA PROTECTION",
            content:
              "TECNOLOGÍA VERTEX processes personal data in accordance with its Privacy Policy, available at tecnologiavertex.com/privacidad.",
          },
          {
            title: "MODIFICATIONS",
            content:
              "TECNOLOGÍA VERTEX reserves the right to modify these Terms and Conditions, prices, or service features at any time.",
          },
          {
            title: "APPLICABLE LEGISLATION AND JURISDICTION",
            content:
              "These Terms and Conditions are governed by the laws of Mexico, and any dispute shall be submitted to the competent courts of Mexico City.",
          },
          {
            title: "CONTACT",
            content:
              "For questions or clarifications, please contact administracion@tecnologiavertex.com.",
          },
        ],
      },
      reembolsos: {
        title: "Return and refund policy",
        subtitle: "HOFFI LEARNING S.A. DE C.V. (TECNOLOGÍA VERTEX)",
        sections: [
          {
            title: "INTRODUCTION",
            content:
              "This Policy establishes the terms under which users may request refunds or cancellations for digital programs purchased at tecnologiavertex.com, owned by HOFFI LEARNING S.A. DE C.V. (TECNOLOGÍA VERTEX).",
          },
          {
            title: "NATURE OF SERVICES",
            content:
              "Services offered by TECNOLOGÍA VERTEX are intangible, customized, and digitally delivered.",
          },
          {
            title: "CASES IN WHICH A REFUND WILL PROCEED",
            content:
              "Refunds may be authorized only for:\n• Duplicate charges caused by a system or gateway error.\n• Failure to deliver access within 48 business hours when attributable to TECNOLOGÍA VERTEX.\n• Material errors in the program description.\n• Permanent cancellation of a program attributable to TECNOLOGÍA VERTEX.",
          },
          {
            title: "PROCEDURE TO REQUEST A REFUND",
            content:
              "Send an email to administracion@tecnologiavertex.com with subject “Refund request”, including full name, purchase email, proof of payment, reason, date, and program name. Responses are issued within 10 business days; approved refunds return to the original card within 5–15 business days depending on the issuing bank.",
          },
          {
            title: "CASES IN WHICH A REFUND WILL NOT PROCEED",
            content:
              "No refunds apply if digital content has already been accessed, for subjective disagreement with style/methodology, discounted/promotional purchases, late/incomplete requests, or technical issues on the user's device or network.",
          },
          {
            title: "CANCELLATIONS",
            content:
              "Cancellations may be requested within 24 hours of payment if access has not yet been activated by emailing administracion@tecnologiavertex.com.",
          },
          {
            title: "MODIFICATIONS AND SUSPENSION OF SERVICES",
            content:
              "TECNOLOGÍA VERTEX may update program structure, duration, or materials without materially impairing learning objectives.",
          },
          {
            title: "CONTACT",
            content:
              "For questions regarding this Policy, contact administracion@tecnologiavertex.com or visit tecnologiavertex.com.",
          },
          {
            title: "ACCEPTANCE",
            content:
              "By purchasing or registering on the Site, the user accepts this Refund Policy.",
          },
        ],
      },
      privacidad: {
        title: "Privacy Policy",
        subtitle: "HOFFI LEARNING S.A. DE C.V. (Tecnología Vertex)",
        sections: [
          {
            title: "IDENTITY AND DOMICILE OF THE DATA CONTROLLER",
            content:
              "HOFFI LEARNING S.A. DE C.V. (“Tecnología Vertex”), domiciled at Torcuato Tasso 245 Floor 4 Office 401, Col. Polanco V Section, Miguel Hidalgo, C.P. 11560, Mexico City, is responsible for protecting personal data collected at tecnologiavertex.com.\n\nContact: administracion@tecnologiavertex.com",
          },
          {
            title: "PERSONAL DATA COLLECTED",
            content:
              "Tecnología Vertex may collect full name, email address, phone number, fiscal/billing data (RFC, legal name), and limited card metadata. Full card numbers are processed exclusively through certified payment gateways.",
          },
          {
            title: "PURPOSES OF PROCESSING PERSONAL DATA",
            content:
              "Primary purposes include managing program access, billing, support, and account notifications. Secondary purposes include promotions, surveys, and internal analytics. To opt out of secondary purposes, email administracion@tecnologiavertex.com.",
          },
          {
            title: "USE OF COOKIES AND SIMILAR TECHNOLOGIES",
            content:
              "We use cookies to improve user experience, analyze traffic, and personalize content. You may disable cookies in your browser settings.",
          },
          {
            title: "TRANSFER OF PERSONAL DATA",
            content:
              "Data may be shared with tax authorities when required by law and with hosting, email, or payment infrastructure providers under LFPDPPP safeguards.",
          },
          {
            title: "SECURITY MEASURES",
            content:
              "Tecnología Vertex implements administrative, technical (SSL/TLS, encryption, access controls, backups), and physical safeguards to protect personal data in accordance with LFPDPPP.",
          },
          {
            title: "ARCO RIGHTS",
            content:
              "You may exercise Access, Rectification, Cancellation, or Opposition rights by emailing administracion@tecnologiavertex.com with your name, request description, and identity verification.",
          },
          {
            title: "LIMITATION AND REVOCATION OF CONSENT",
            content:
              "You may revoke consent or request exclusion from promotional communications at any time by writing to administracion@tecnologiavertex.com.",
          },
          {
            title: "DATA RETENTION AND TERMS",
            content:
              "Personal data is retained for as long as necessary to fulfill the stated purposes or as required by applicable administrative and legal retention periods.",
          },
          {
            title: "CHANGES TO THE PRIVACY NOTICE",
            content:
              "Updates will be published at tecnologiavertex.com/privacidad and take effect upon publication.",
          },
          {
            title: "ACCEPTANCE",
            content:
              "By using this Site or purchasing services from Tecnología Vertex, you accept this Privacy Policy.",
          },
        ],
      },
    },
  },
};