// Detalle de cada página de rubro. Después de cambiar algo aquí:  node herramientas/generar.mjs
//   gancho: la frase del inicio        h1, lead: la portada de la página
//   hoy:    [problema, cómo queda]     mods: [nombre corto, qué incluye (3), qué ganas], en el mismo orden de rubros.mjs
//   benef:  para ti, para tu equipo y para tus clientes
//   camino: los pasos de un caso de principio a fin
//   faq:    [pregunta, respuesta]

export default {
  clinicas: {
    gancho: "Citas, historial y cobros en un solo lugar.",
    h1: "Tu clínica en orden, de la primera cita al último pago.",
    lead: "Creamos el sistema que tu recepción, tus especialistas y tus pacientes usan todos los días.",
    hoy: [
      ["La agenda vive en un cuaderno", "Una agenda por especialista que todos ven al mismo tiempo."],
      ["Los pacientes faltan sin avisar", "Un recordatorio por WhatsApp el día anterior, con opción de cambiar la hora."],
      ["El historial está en carpetas", "La ficha de cada paciente se abre en segundos desde cualquier consultorio."],
      ["Nadie sabe quién debe", "Cada tratamiento muestra lo pagado, lo pendiente y la próxima cuota."],
      ["Los mensajes esperan hasta mañana", "Un agente responde a cualquier hora y ofrece horarios libres."],
    ],
    mods: [
      ["Página web", ["Una página por especialidad", "Reserva en línea conectada a tu agenda", "Registro de la campaña que trajo a cada paciente"], "Sabes qué anuncio te trae pacientes y cuál solo gasta."],
      ["Agenda", ["Horarios por especialista y consultorio", "Bloqueos, feriados y sobreturnos", "Lista de espera para cubrir cancelaciones"], "Recepción deja de cruzar cuadernos para dar una hora."],
      ["Agente de IA", ["Respuestas sobre precios, ubicación y preparación", "Reserva y cambio de citas", "Pase a una persona cuando el caso lo pide"], "Tu recepción atiende a quien está al frente, no al teléfono."],
      ["Historial", ["Antecedentes, evolución y archivos", "Permisos por rol", "Alertas de próximos controles"], "Cualquier especialista entiende el caso antes de entrar a la consulta."],
      ["Cobros", ["Presupuesto por tratamiento", "Pagos en cuotas y con QR", "Aviso de saldos pendientes"], "El plan y el dinero están en la misma hoja, sin sorpresas."],
      ["Tablero", ["Ingresos por especialidad", "Inasistencias por semana", "Tratamientos en curso"], "Decides con los números de hoy, no con los del mes pasado."],
    ],
    benef: {
      clientes: "Para tus pacientes",
      ti: ["Ves ingresos y pendientes sin pedir reportes", "La información es de la clínica, no de una persona", "Sabes qué especialidad conviene impulsar"],
      equipo: ["Menos llamadas para confirmar citas", "Un solo lugar para buscar a un paciente", "Cada rol ve solo lo que necesita"],
      cliente: ["Reservan sin esperar a que alguien conteste", "Reciben recordatorios e indicaciones", "Pagan desde el celular"],
    },
    camino: { titulo: "El camino de un paciente", pasos: [["Escribe", "Ve tu anuncio y pregunta por WhatsApp."], ["Reserva", "El agente le ofrece horarios libres."], ["Recuerda", "Recibe un aviso el día anterior."], ["Se atiende", "El especialista abre su ficha completa."], ["Paga y vuelve", "Usa el QR y deja fijado su próximo control."]] },
    faq: [
      ["¿Pueden pasar mis historias clínicas al sistema?", "Revisamos cómo las tienes hoy: papel, planillas u otro programa. Según el formato, te decimos qué se puede importar y qué conviene cargar a medida que cada paciente vuelve."],
      ["¿Quién puede ver los datos de un paciente?", "Tú lo decides. Definimos permisos por rol, para que recepción, especialistas y administración vean solo lo que les corresponde."],
      ["¿Sirve si tengo varias sucursales?", "Sí. Cada sucursal puede tener su agenda y su equipo, con un tablero que las reúne."],
      ["¿El agente da consejos médicos?", "No. Informa, agenda y recuerda. Las consultas clínicas pasan a tu equipo."],
    ],
  },

  veterinarias: {
    gancho: "Vacunas, consultas y tienda en un solo lugar.",
    h1: "Tu veterinaria al día, con cada mascota en su ficha.",
    lead: "Creamos el sistema que une la consulta, la peluquería, la farmacia y la tienda.",
    hoy: [
      ["Las vacunas se anotan en carnets de papel", "Cada dosis queda en la ficha y el sistema sabe cuándo toca la próxima."],
      ["Los dueños se olvidan de volver", "Un mensaje por WhatsApp avisa la fecha y ofrece horarios."],
      ["La historia de Toby está en otro cuaderno", "Buscas por mascota o por dueño y ves todo su recorrido."],
      ["Los medicamentos vencen en el estante", "Una alerta avisa antes de la fecha de vencimiento."],
      ["La consulta y la tienda se cobran aparte", "Una sola cuenta con servicios, medicamentos y productos."],
    ],
    mods: [
      ["Página web", ["Servicios, horarios y urgencias", "Reserva de consultas y baños", "Anuncios para la gente de tu zona"], "Te encuentran y reservan sin tener que llamar."],
      ["Agenda", ["Consultorio, cirugía y peluquería", "Duración distinta por servicio", "Aviso cuando la mascota está lista"], "Un baño largo ya no choca con una consulta."],
      ["Historial", ["Vacunas, peso y exámenes", "Fotos, recetas y archivos", "Varias mascotas por dueño"], "Cualquier veterinario del equipo puede seguir el caso."],
      ["Agente de IA", ["Recordatorio de vacunas y desparasitación", "Reserva por WhatsApp", "Pase inmediato a una persona si es urgente"], "Los controles dejan de depender de la memoria del dueño."],
      ["Inventario", ["Lotes y fechas de vencimiento", "Descuento automático de lo usado en consulta", "Aviso de reposición"], "Compras lo que falta y evitas botar lo que venció."],
      ["Caja", ["Consulta y productos en una cuenta", "Pago con QR, efectivo o a cuenta", "Cierre de caja por turno"], "La caja del día cuadra con lo que se atendió."],
    ],
    benef: {
      clientes: "Para los dueños",
      ti: ["Ves cuánto deja cada servicio", "Controlas farmacia y tienda en un mismo stock", "Tus clientes vuelven con un motivo claro"],
      equipo: ["Fichas completas antes de cada consulta", "Una agenda sin choques entre áreas", "Menos mensajes repetidos por contestar"],
      cliente: ["Saben cuándo toca la próxima vacuna", "Reservan por WhatsApp", "Reciben un aviso cuando su mascota está lista"],
    },
    camino: { titulo: "El camino de una mascota", pasos: [["Recibe el aviso", "A Toby le toca su vacuna este mes."], ["Reserva", "Su dueña elige la hora por WhatsApp."], ["Se atiende", "El veterinario abre su ficha y registra la dosis."], ["Paga todo junto", "La consulta y el alimento, en una cuenta."], ["Queda programado", "El sistema agenda el próximo aviso."]] },
    faq: [
      ["¿Puedo cargar las mascotas que ya atiendo?", "Sí. Si las tienes en una planilla, vemos cómo importarlas. Si están en papel, se cargan a medida que cada una vuelve."],
      ["¿Funciona para consulta y pet shop a la vez?", "Sí. La consulta, la peluquería y la tienda usan el mismo stock y la misma caja."],
      ["¿Qué pasa si escriben por una urgencia?", "El agente reconoce el mensaje, da el teléfono de urgencias y avisa a tu equipo. No da diagnósticos."],
      ["¿Puedo empezar solo con las vacunas?", "Sí. Es un buen comienzo: fichas, vacunas y recordatorios. La tienda y la caja se suman después."],
    ],
  },

  restaurantes: {
    gancho: "De la mesa a la cocina, sin papelitos.",
    h1: "Tu restaurante conectado, de la mesa a la cocina.",
    lead: "Creamos el sistema que ordena el salón, la cocina, el delivery y la caja.",
    hoy: [
      ["Las comandas se pierden", "Cada pedido llega escrito a la pantalla de cocina, con mesa y notas."],
      ["El menú impreso queda viejo", "Cambias un precio o apagas un plato y el QR se actualiza al instante."],
      ["La caja no cuadra al cerrar", "Cada cuenta sale de lo que se pidió y el cierre muestra las diferencias."],
      ["Se acaba un ingrediente en pleno servicio", "Cada plato vendido descuenta su receta y te avisa qué comprar."],
      ["Las reservas quedan en el chat", "El sistema asigna la mesa y envía el recordatorio."],
    ],
    mods: [
      ["Menú QR", ["Fotos, precios y alérgenos", "Platos que se apagan cuando se acaban", "Pedido desde la mesa"], "El cliente decide sin esperar la carta y tú cambias precios sin imprimir."],
      ["Cocina", ["Pantalla por estación", "Tiempo de cada pedido a la vista", "Notas y cambios resaltados"], "La cocina sabe qué sale primero sin que nadie grite."],
      ["Caja", ["Cuenta por mesa o por persona", "Pago con QR, efectivo o tarjeta", "Cierre por turno y por cajero"], "Sabes cuánto entró y quién lo cobró."],
      ["Reservas", ["Mapa de mesas y turnos", "Reserva por web o WhatsApp", "Recordatorio y lista de espera"], "Las mesas que se liberan se vuelven a ofrecer."],
      ["Delivery", ["Página de pedidos propia", "Zonas y costos de envío", "Seguimiento para el cliente"], "Tus clientes quedan en tu base de datos, no en la de otra app."],
      ["Inventario", ["Recetas con sus cantidades", "Costo por plato", "Lista de compras sugerida"], "Ves qué platos dejan ganancia y cuáles solo dan trabajo."],
    ],
    benef: {
      clientes: "Para tus comensales",
      ti: ["Ves las ventas del turno desde donde estés", "Conoces el costo real de cada plato", "Tienes tu propia lista de clientes"],
      equipo: ["Menos viajes entre el salón y la cocina", "Pedidos claros, sin letra ilegible", "Un cierre de caja más corto"],
      cliente: ["Ven el menú con fotos", "Piden y pagan sin esperar", "Reservan en un mensaje"],
    },
    camino: { titulo: "El camino de un pedido", pasos: [["Escanea", "El cliente abre el menú en la mesa."], ["Pide", "Elige sus platos y agrega notas."], ["Se prepara", "La cocina lo recibe en su pantalla."], ["Paga", "La cuenta ya está armada."], ["Se descuenta", "El inventario baja según la receta."]] },
    faq: [
      ["¿Necesito comprar equipos?", "Muchas veces alcanza con los celulares, tablets o computadoras que ya tienes. En el diagnóstico vemos si hace falta una impresora o una pantalla."],
      ["¿Qué pasa si se corta internet?", "Lo planificamos según tu local. Se puede preparar un modo que guarde los pedidos y los sincronice cuando vuelva la conexión."],
      ["¿Mis meseros van a poder usarlo?", "Lo diseñamos con tus pasos y tus nombres, y acompañamos al equipo en los primeros turnos."],
      ["¿Puedo seguir con las apps de delivery?", "Sí. Tu página de pedidos se suma a los canales que ya usas."],
    ],
  },

  tiendas: {
    gancho: "Vende igual en el local que en internet.",
    h1: "Tu tienda abierta siempre, con el stock que sí tienes.",
    lead: "Creamos la tienda en línea y el sistema que la mantiene al día con tu local.",
    hoy: [
      ["El stock está en la cabeza de alguien", "Existencias por talla, color y sucursal, siempre al día."],
      ["Vendes algo que ya no hay", "La web y el mostrador descuentan del mismo inventario."],
      ["Respondes precios todo el día", "Un agente contesta, muestra opciones y crea el pedido."],
      ["No sabes qué producto deja ganancia", "Ventas, costos y margen por producto en una pantalla."],
      ["Los pedidos se anotan en una libreta", "Cada compra avanza de preparar a entregado, con aviso al cliente."],
    ],
    mods: [
      ["Tienda web", ["Catálogo con tallas y colores", "Pago en línea y con QR", "Envíos y recojo en tienda"], "Vendes cuando el local está cerrado."],
      ["Caja", ["Venta rápida con código de barras", "Descuentos y ventas a cuenta", "Cierre por vendedor"], "Cobras sin buscar precios en una lista."],
      ["Inventario", ["Traspasos entre sucursales", "Alerta de productos por acabarse", "Productos sin movimiento"], "Compras con datos y no por corazonada."],
      ["Pedidos", ["Estados claros de cada compra", "Etiquetas de envío", "Avisos automáticos al cliente"], "Nadie pregunta dónde está su paquete."],
      ["Agente de IA", ["Precios, tallas y ubicación", "Sugerencias según lo que buscan", "Pedido creado desde el chat"], "Las consultas de la noche también terminan en pedidos."],
      ["Tablero", ["Ventas por producto y sucursal", "Margen por categoría", "Resultado de cada anuncio"], "Sabes en qué invertir el próximo mes."],
    ],
    benef: {
      clientes: "Para tus clientes",
      ti: ["Un solo inventario para todos tus canales", "Ganancia por producto a la vista", "Sucursales comparadas en un tablero"],
      equipo: ["Precios y existencias en segundos", "Pedidos ordenados por prioridad", "Menos conteos a mano"],
      cliente: ["Compran a cualquier hora", "Saben si hay su talla antes de ir", "Reciben avisos de su envío"],
    },
    camino: { titulo: "El camino de una venta", pasos: [["Pregunta", "Escribe por un vestido que vio en redes."], ["Elige", "El agente muestra tallas y colores disponibles."], ["Paga", "Recibe el QR y confirma."], ["Se prepara", "Tu equipo ve el pedido y lo empaca."], ["Recibe", "El stock ya se descontó en todas partes."]] },
    faq: [
      ["Ya tengo un catálogo en Excel, ¿sirve?", "Sí. Una planilla ordenada acelera mucho la carga inicial. Revisamos columnas, fotos y variantes contigo."],
      ["¿Puedo vender solo en línea?", "Sí. El punto de venta es opcional y se puede sumar cuando abras un local."],
      ["¿Se conecta con mis redes?", "Podemos llevar a tu tienda a quien te escribe o ve tus anuncios, y registrar de dónde llegó cada compra."],
      ["¿Quién carga los productos nuevos?", "Tu equipo, desde un panel sencillo. Te enseñamos a hacerlo y te acompañamos al inicio."],
    ],
  },

  distribuidoras: {
    gancho: "Del pedido al cobro, sin copiar a mano.",
    h1: "Tu distribuidora conectada, del pedido al cobro.",
    lead: "Creamos el sistema que une a vendedores, almacén, choferes y cobranza.",
    hoy: [
      ["Los pedidos se copian del chat a una planilla", "El pedido entra al sistema tal como llega: texto, audio o foto."],
      ["El almacén arma con papeles", "Una lista clara de qué juntar, dónde está y en qué orden."],
      ["La mercadería vence sin que nadie lo note", "Lotes y fechas a la vista. Sale primero lo que vence antes."],
      ["Los choferes llaman para pedir direcciones", "La ruta ordenada en el celular, con la entrega confirmada."],
      ["No se sabe cuánto deben los clientes", "Saldos y límites de crédito al día, con recordatorios automáticos."],
    ],
    mods: [
      ["Pedidos", ["Lectura de textos, audios y fotos", "Revisión antes de confirmar", "Precios según el cliente"], "Tu equipo revisa pedidos, ya no los transcribe."],
      ["Portal", ["Catálogo con precios propios", "Repetir el último pedido", "Vista para vendedores en la calle"], "El cliente pide cuando quiere y el vendedor visita para vender."],
      ["Almacén", ["Ubicación, lote y vencimiento", "Entradas, salidas y mermas", "Conteos desde el celular"], "Lo que dice el sistema es lo que hay en el estante."],
      ["Preparación", ["Pedidos agrupados por ruta", "Faltantes avisados a tiempo", "Control antes de cargar"], "El camión sale con lo que el cliente pidió."],
      ["Rutas", ["Paradas ordenadas en el mapa", "Foto o firma de entrega", "Seguimiento desde la oficina"], "Sabes qué se entregó sin llamar al chofer."],
      ["Cobranza", ["Saldos por cliente y antigüedad", "Límite de crédito al vender", "Recordatorios automáticos"], "Cobras antes y decides a quién seguir dando crédito."],
    ],
    benef: {
      clientes: "Para tus clientes",
      ti: ["Ventas por zona, vendedor y producto", "Deuda total siempre visible", "Menos mercadería perdida por vencimiento"],
      equipo: ["Pedidos que se escriben una sola vez", "Listas claras para juntar y cargar", "Rutas ordenadas en el celular"],
      cliente: ["Piden como siempre, por WhatsApp", "Ven sus precios y su saldo", "Saben cuándo llega su pedido"],
    },
    camino: { titulo: "El camino de un pedido", pasos: [["Llega", "El cliente manda un audio con su lista."], ["Se registra", "El sistema lo escribe y tu equipo lo revisa."], ["Se prepara", "El almacén junta según ubicación y lote."], ["Se entrega", "El chofer confirma con una foto."], ["Se cobra", "El saldo se actualiza y sale el recordatorio."]] },
    faq: [
      ["¿Se conecta con mi sistema contable?", "Depende de cuál uses. En el diagnóstico revisamos si permite conexión directa o si conviene intercambiar archivos."],
      ["¿Mis clientes tienen que aprender algo nuevo?", "No. Pueden seguir pidiendo por WhatsApp. El portal es para quien prefiera hacerlo solo."],
      ["¿Funciona sin señal en ruta?", "Se puede preparar la app del chofer para guardar las entregas y enviarlas cuando recupere señal."],
      ["¿Y si el sistema entiende mal un audio?", "Nada se confirma solo si tú no quieres. El pedido queda en revisión y tu equipo corrige lo que haga falta."],
    ],
  },

  inmobiliarias: {
    gancho: "Cada interesado con un próximo paso.",
    h1: "Tu inmobiliaria sin interesados perdidos.",
    lead: "Creamos el portal, el seguimiento y los contratos que tus asesores usan a diario.",
    hoy: [
      ["Los interesados quedan en el celular del asesor", "Cada consulta entra al sistema con su presupuesto, zona y plazo."],
      ["Nadie hace seguimiento después de la visita", "Tareas y mensajes programados hasta que haya una respuesta."],
      ["Las propiedades están en varias planillas", "Un solo inventario con fotos, precio y estado."],
      ["Los contratos se arman copiando otro", "Tu plantilla se completa con los datos de la propiedad y el cliente."],
      ["Los alquileres se cobran de memoria", "Vencimientos, pagos y recordatorios en un calendario."],
    ],
    mods: [
      ["Portal", ["Fotos, mapa y filtros", "Ficha para compartir por WhatsApp", "Estado: disponible, reservada o vendida"], "Tu catálogo tiene tu marca y siempre está al día."],
      ["Campañas", ["Página propia por inmueble", "Consultas por anuncio", "Costo por interesado"], "Inviertes en las propiedades que generan visitas."],
      ["Interesados", ["Presupuesto, zona y necesidad", "Etapas del proceso de venta", "Coincidencias con propiedades nuevas"], "Cuando entra una casa, ya sabes a quién llamar."],
      ["Agente de IA", ["Preguntas de calificación", "Visitas en el calendario del asesor", "Respuesta fuera de horario"], "Tus asesores hablan con quien sí puede comprar."],
      ["Contratos", ["Carpeta por propiedad", "Plantillas con datos automáticos", "Aviso de documentos faltantes"], "Un contrato deja de tomar una tarde."],
      ["Alquileres", ["Calendario de vencimientos", "Recordatorio con QR", "Resumen mensual al propietario"], "El propietario se informa sin tener que preguntarte."],
    ],
    benef: {
      clientes: "Para compradores y propietarios",
      ti: ["Ves en qué etapa está cada negocio", "Los contactos son de la empresa", "Comparas resultados por asesor y campaña"],
      equipo: ["Interesados ya calificados", "Visitas ordenadas en su calendario", "Documentos a mano en la reunión"],
      cliente: ["Encuentran propiedades con filtros claros", "Agendan visitas sin esperar", "Reciben su resumen de alquiler"],
    },
    camino: { titulo: "El camino de un interesado", pasos: [["Consulta", "Ve un anuncio y escribe."], ["Califica", "El agente pregunta zona, plazo y presupuesto."], ["Visita", "La cita entra al calendario del asesor."], ["Decide", "El seguimiento continúa hasta su respuesta."], ["Firma", "El contrato sale con los datos cargados."]] },
    faq: [
      ["¿Puedo seguir publicando en otros portales?", "Sí. Tu portal es tu base. Vemos cuáles de los que usas permiten sincronizar y cuáles se cargan a mano."],
      ["¿Sirve para vender lotes o departamentos en preventa?", "Sí. Se puede sumar un plano interactivo que muestre las unidades disponibles, reservadas y vendidas."],
      ["¿Los contratos tienen validez legal?", "El sistema completa la plantilla que tú y tu abogado aprobaron. La revisión y la firma siguen siendo tuyas."],
      ["¿Qué pasa si un asesor se va?", "Sus contactos y su historial se quedan en el sistema y se reasignan a otra persona."],
    ],
  },

  institutos: {
    gancho: "De la inscripción al certificado.",
    h1: "Tu instituto organizado, de la inscripción al certificado.",
    lead: "Creamos el sistema que une a alumnos, docentes y administración.",
    hoy: [
      ["Las inscripciones se hacen en filas y papeles", "El alumno se inscribe, sube documentos y paga desde el celular."],
      ["Nadie sabe quién debe la cuota", "Un estado de cuenta por alumno, con recordatorio antes de la fecha."],
      ["Dos grupos caen en la misma aula", "El horario avisa el choque antes de guardarlo."],
      ["Los materiales se pierden en grupos de chat", "Un aula virtual con clases, tareas y notas en orden."],
      ["Preguntan los mismos costos cada día", "Un agente responde fechas, precios y requisitos."],
    ],
    mods: [
      ["Campañas", ["Página por curso o carrera", "Formulario conectado al sistema", "Interesados por anuncio"], "Abres cursos sabiendo cuánta gente está interesada."],
      ["Inscripción", ["Elección de curso y horario", "Carga de documentos", "Pago de matrícula"], "El inicio de curso deja de ser una fila."],
      ["Aula virtual", ["Clases y materiales por módulo", "Tareas, exámenes y notas", "Acceso desde el celular"], "El alumno siempre sabe qué sigue."],
      ["Horarios", ["Aulas, grupos y docentes", "Aviso de choques", "Asistencia desde el celular"], "Armas el semestre sin mover papelitos en una pared."],
      ["Cuotas", ["Plan de pagos por alumno", "Becas y descuentos", "Recordatorio con QR"], "Sabes cuánto entra este mes y cuánto falta."],
      ["Agente de IA", ["Costos, fechas y requisitos", "Seguimiento a quien no se inscribió", "Pase a una persona del equipo"], "Quien preguntó en la noche tiene respuesta esa misma noche."],
    ],
    benef: {
      clientes: "Para alumnos y padres",
      ti: ["Ingresos por curso y por mes", "Alumnos activos, nuevos y en riesgo", "Tu marca en cada pantalla"],
      equipo: ["Listas y notas en un solo lugar", "Menos consultas repetidas en secretaría", "Horarios sin choques"],
      cliente: ["Se inscriben desde su casa", "Encuentran clases y tareas ordenadas", "Pagan antes de que venza"],
    },
    camino: { titulo: "El camino de un alumno", pasos: [["Pregunta", "Consulta por un curso en WhatsApp."], ["Se inscribe", "Elige horario y paga la matrícula."], ["Estudia", "Entra al aula virtual con su cuenta."], ["Avanza", "Ve sus notas, tareas y cuotas."], ["Se certifica", "Recibe su certificado al aprobar."]] },
    faq: [
      ["¿Sirve para clases presenciales?", "Sí. El aula virtual es opcional. Inscripción, horarios, asistencia y cuotas funcionan igual en modalidad presencial."],
      ["¿Puedo cargar a mis alumnos actuales?", "Sí. Con una planilla de alumnos, cursos y saldos hacemos la carga inicial y la revisamos contigo."],
      ["¿Los padres pueden ver el avance?", "Sí. Se puede dar un acceso para padres con notas, asistencia y cuotas."],
      ["¿Cuándo conviene empezar?", "Antes de tu próximo periodo de inscripciones, para que el curso arranque con los datos completos."],
    ],
  },

  servicios: {
    gancho: "Clientes, casos y plazos a la vista.",
    h1: "Tu estudio con cada caso, plazo y cobro a la vista.",
    lead: "Creamos el sistema para abogados, contadores, consultores y arquitectos que venden su tiempo.",
    hoy: [
      ["Los documentos están en correos y chats", "Un expediente por caso, con buscador y permisos."],
      ["Los plazos dependen de tu memoria", "Avisos antes de cada vencimiento, para ti y tu equipo."],
      ["Cada propuesta empieza de cero", "Eliges el servicio y tu plantilla se completa sola."],
      ["El cliente llama para saber cómo va", "Un portal donde ve el avance y sube lo que falta."],
      ["No sabes qué casos dejan ganancia", "Horas, honorarios y cobros por caso en una vista."],
    ],
    mods: [
      ["Portal", ["Avance de cada caso", "Subida segura de documentos", "Acceso con cuenta propia"], "Tus clientes se informan sin interrumpirte."],
      ["Clientes", ["Consultas por tema y urgencia", "Responsable y próximo paso", "Historial de conversaciones"], "Ninguna consulta se queda en un chat personal."],
      ["Propuestas", ["Plantillas por servicio", "Aceptación en línea", "Aviso cuando la abren"], "Envías la propuesta mientras el interés sigue vivo."],
      ["Expedientes", ["Documentos, notas y versiones", "Buscador en todo el archivo", "Permisos por persona"], "Encuentras un documento en segundos, aunque lo haya guardado otro."],
      ["Agenda", ["Reuniones reservadas en línea", "Plazos por caso", "Avisos al equipo"], "Los vencimientos se ven con tiempo para actuar."],
      ["Cobros", ["Registro de horas", "Honorarios y cuotas", "Rentabilidad por caso"], "Sabes qué trabajo conviene aceptar y cuánto cobrar."],
    ],
    benef: {
      clientes: "Para tus clientes",
      ti: ["Rentabilidad por caso y por cliente", "Plazos del estudio en una sola vista", "El conocimiento queda en la empresa"],
      equipo: ["Expedientes completos y ordenados", "Tareas con responsable y fecha", "Menos trabajo de copiar y pegar"],
      cliente: ["Ven el avance cuando quieren", "Saben qué documentos faltan", "Aceptan y pagan en línea"],
    },
    camino: { titulo: "El camino de un caso", pasos: [["Consulta", "Llega por la web o por WhatsApp."], ["Propuesta", "Sale desde tu plantilla y se acepta en línea."], ["Expediente", "Se abre con sus documentos y plazos."], ["Avance", "El cliente lo sigue desde su portal."], ["Cobro", "Las horas y cuotas quedan registradas."]] },
    faq: [
      ["¿Cómo se protege la información de mis clientes?", "Definimos accesos por persona y por caso, y revisamos contigo dónde se guardan los datos antes de construir."],
      ["¿Puedo usar mis propias plantillas?", "Sí. Trabajamos con tus contratos, informes y propuestas, y automatizamos los datos que se repiten."],
      ["¿Sirve si trabajo solo?", "Sí, siempre que tengas un volumen de casos que justifique ordenarlo. En el diagnóstico te lo decimos con franqueza."],
      ["¿La IA redacta por mí?", "Puede ordenar consultas y buscar en tus documentos. La revisión profesional sigue siendo tuya."],
    ],
  },
};
