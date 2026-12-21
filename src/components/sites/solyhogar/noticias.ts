// Noticias y artículos del blog. El primero de la lista es el más reciente.
// Cada artículo tiene su página en /noticias/<slug>.

export type Noticia = {
  slug: string; // sin espacios ni tildes: "documentos-para-vender"
  titulo: string;
  fecha: string; // "2026-12-01"
  categoria: "Noticias" | "Consejos" | "Mercado";
  resumen: string;
  imagen?: string; // ruta en /public
  // Bloques del artículo: un subtítulo ("## ...") o un párrafo; "- " al inicio para listas.
  cuerpo: string[];
};

const lista: Noticia[] = [
  {
    slug: "gastos-al-comprar-una-vivienda-en-galicia",
    titulo: "Cuánto cuesta comprar una casa en Galicia, además del precio",
    fecha: "2026-12-15",
    categoria: "Consejos",
    imagen: "/sites/solyhogar/foto-llaves.jpg",
    resumen:
      "Impuestos, notaría, registro y gestoría. Lo que conviene tener ahorrado aparte de la entrada para no llevarse sorpresas el día de la firma.",
    cuerpo: [
      "Cuando se calcula si una casa entra en el presupuesto, es fácil olvidarse de los gastos que acompañan a la compra. Como orientación, en una vivienda de segunda mano suelen sumar alrededor de un 10 % del precio, y la mayor parte son impuestos.",
      "## Impuestos",
      "- Vivienda de segunda mano: se paga el Impuesto de Transmisiones Patrimoniales (ITP). En Galicia el tipo general es del 8 %.",
      "- Hay tipos reducidos para la vivienda habitual de algunos compradores, como menores de 36 años, familias numerosas o monoparentales y personas con discapacidad, siempre que se cumplan los límites de patrimonio. Vale la pena comprobar si te corresponde antes de firmar.",
      "- Vivienda nueva, comprada directamente al promotor: en lugar de ITP se paga IVA, que para viviendas es del 10 %, más el impuesto de Actos Jurídicos Documentados.",
      "## Notaría, registro y gestoría",
      "- Notaría: depende del precio y de la extensión de la escritura. Suele oscilar entre unos cientos de euros y algo más de mil.",
      "- Registro de la Propiedad: inscribe la vivienda a tu nombre. Lo habitual es que lo pague el comprador.",
      "- Gestoría: si la contratas, se encarga de liquidar los impuestos y de llevar la escritura al registro.",
      "## Si pides hipoteca",
      "El banco suele financiar como máximo el 80 % del valor de tasación. Eso significa que, además de los gastos, necesitarás ahorrado el 20 % restante. La tasación la paga el comprador; la notaría, el registro y la gestoría de la hipoteca corresponden al banco.",
      "## Antes de dar la señal",
      "Pide que te hagan un cálculo con números reales antes de firmar las arras. En Sol & Hogar te preparamos esa cuenta con el precio de la casa que te interesa, para que sepas exactamente cuánto necesitas.",
      "Los tipos y límites de los impuestos cambian con las leyes de cada año. Para tu caso concreto, confírmalos con la Axencia Tributaria de Galicia o con tu gestoría.",
    ],
  },
  {
    slug: "que-son-las-arras",
    titulo: "Arras: qué firmas cuando reservas una casa",
    fecha: "2026-12-08",
    categoria: "Consejos",
    imagen: "/sites/solyhogar/foto-salon-diseno.jpg",
    resumen:
      "El contrato de arras es el paso entre el acuerdo de palabra y la notaría. Te explicamos los tipos que existen y qué ocurre si una de las partes desiste.",
    cuerpo: [
      "Cuando comprador y vendedor se ponen de acuerdo en el precio, lo normal es firmar un contrato de arras. El comprador entrega una cantidad como señal, que suele rondar el 10 % del precio, y ambas partes se comprometen a firmar la escritura en un plazo.",
      "## Los tres tipos de arras",
      "- Penitenciales: son las más habituales. Permiten a cualquiera de las dos partes desistir de la operación. Si es el comprador, pierde la señal; si es el vendedor, tiene que devolverla duplicada.",
      "- Confirmatorias: son un pago a cuenta del precio. Si alguien incumple, la otra parte puede exigir que se cumpla el contrato o pedir que se resuelva con indemnización.",
      "- Penales: fijan una penalización por incumplir, pero además se puede exigir que la venta siga adelante.",
      "Si el contrato no dice claramente de qué tipo son, se entienden como confirmatorias. Por eso es importante que quede escrito.",
      "## Qué debe incluir el contrato",
      "- Datos de las partes y de la vivienda, con su referencia catastral.",
      "- Precio total, cantidad entregada y cómo se pagará el resto.",
      "- Fecha límite para firmar en la notaría.",
      "- Quién paga cada gasto y en qué estado se entrega la casa: libre de cargas, de inquilinos y al corriente de pagos.",
      "- Si dependes de una hipoteca, qué ocurre si el banco no la concede.",
      "## Antes de firmar",
      "Pide una nota simple del Registro para comprobar que quien vende es el propietario y que no hay cargas ocultas. En Sol & Hogar redactamos el contrato de arras y revisamos estos puntos contigo.",
    ],
  },
  {
    slug: "impuestos-al-vender-una-vivienda",
    titulo: "Qué impuestos pagas cuando vendes tu casa",
    fecha: "2026-11-28",
    categoria: "Consejos",
    imagen: "/sites/solyhogar/foto-casa-atardecer.jpg",
    resumen:
      "La plusvalía municipal y la declaración de la renta son los dos impuestos que corresponden al vendedor. Te contamos cuándo se pagan y en qué casos puedes no pagar.",
    cuerpo: [
      "Vender una vivienda tiene consecuencias fiscales para el vendedor. Conviene conocerlas antes de fijar el precio, para saber qué importe neto recibirás.",
      "## Plusvalía municipal",
      "Es un impuesto del ayuntamiento que grava la subida de valor del suelo durante los años en que has sido propietario. Lo paga el vendedor, salvo que se pacte otra cosa.",
      "- Si vendes por menos de lo que te costó, puedes acreditarlo y no pagar.",
      "- Se puede calcular de dos formas, según los años transcurridos o según la ganancia real, y puedes elegir la que te resulte más favorable.",
      "- El plazo para presentarla es de 30 días hábiles desde la venta.",
      "## Declaración de la renta",
      "Si vendes por más de lo que pagaste, la diferencia es una ganancia que se declara en el IRPF del año siguiente. Para calcularla se suman al precio de compra los gastos e impuestos que pagaste entonces, y se restan del precio de venta los gastos de vender.",
      "Hay casos en los que esa ganancia no tributa:",
      "- Si eres mayor de 65 años y vendes tu vivienda habitual.",
      "- Si reinviertes el dinero en otra vivienda habitual en un plazo de dos años.",
      "## Otros gastos del vendedor",
      "- Certificado de eficiencia energética.",
      "- Cancelación registral de la hipoteca, si la tenías.",
      "- Los recibos pendientes del IBI y la comunidad hasta el día de la venta.",
      "Cada caso tiene matices. Antes de poner tu casa a la venta te ayudamos a hacer la cuenta y, si hace falta, te ponemos en contacto con un asesor fiscal de confianza.",
    ],
  },
  {
    slug: "como-se-calcula-el-precio-de-una-casa",
    titulo: "Cómo se calcula lo que vale tu casa",
    fecha: "2026-11-24",
    categoria: "Mercado",
    imagen: "/sites/solyhogar/foto-casa-moderna.jpg",
    resumen:
      "Poner bien el precio desde el primer día es lo que más acorta la venta. Estos son los factores que miramos cuando valoramos una vivienda.",
    cuerpo: [
      "Una casa con el precio demasiado alto pasa semanas en los portales sin recibir visitas, y cuando por fin se rebaja ya parece que tiene algún problema. Una casa bien valorada desde el principio se vende antes y, muchas veces, mejor.",
      "## Lo que se compara",
      "La base de cualquier valoración son las ventas reales de viviendas parecidas en la misma zona. No los precios que piden los anuncios, que suelen estar por encima, sino los precios a los que realmente se han cerrado las ventas.",
      "## Lo que sube o baja el precio",
      "- Ubicación concreta: la calle, los servicios cercanos, el transporte y el ruido.",
      "- Superficie útil y distribución: dos casas con los mismos metros pueden valer distinto si una aprovecha mejor el espacio.",
      "- Planta, ascensor y orientación: la luz natural se valora mucho.",
      "- Estado de conservación y reformas recientes, sobre todo de cocina, baños, ventanas y calefacción.",
      "- Extras como garaje, trastero, terraza o jardín.",
      "- Eficiencia energética: cada vez pesa más en la decisión del comprador.",
      "- Gastos fijos: la cuota de comunidad y el IBI también se tienen en cuenta.",
      "## Valoración gratuita",
      "En Sol & Hogar visitamos tu casa, la comparamos con las ventas reales de tu zona y te damos un precio razonado, sin compromiso. Puedes pedirla desde la sección de valoración.",
    ],
  },
  {
    slug: "pedir-una-hipoteca-paso-a-paso",
    titulo: "Pedir una hipoteca paso a paso",
    fecha: "2026-11-12",
    categoria: "Consejos",
    imagen: "/sites/solyhogar/foto-salon-luz.jpg",
    resumen:
      "Desde saber cuánto te pueden prestar hasta la firma en la notaría. Qué te pedirá el banco y qué documentos recibirás antes de firmar.",
    cuerpo: [
      "Lo ideal es hablar con el banco antes de empezar a buscar casa. Así sabes qué presupuesto real tienes y puedes moverte rápido cuando aparezca la vivienda que te gusta.",
      "## 1. Calcula lo que puedes pagar",
      "Como regla general, la cuota de la hipoteca no debería superar el 30 o 35 % de los ingresos netos del hogar. Recuerda que necesitarás ahorrada la parte que el banco no financia, normalmente el 20 %, más los gastos de compra.",
      "## 2. Compara ofertas",
      "- Tipo fijo: pagas siempre la misma cuota.",
      "- Tipo variable: la cuota cambia según el euríbor.",
      "- Tipo mixto: fijo unos años y variable el resto.",
      "Fíjate también en la TAE y en los productos que te piden contratar para bonificar el interés, como seguros o domiciliar la nómina.",
      "## 3. Tasación",
      "Una vez elegida la vivienda, el banco encarga una tasación para saber cuánto vale. Lo que te prestan depende de esa cifra, no del precio que hayas pactado.",
      "## 4. Documentos antes de firmar",
      "El banco te entregará la Ficha Europea de Información Normalizada (FEIN), con todas las condiciones. Desde ese momento tienes al menos 10 días naturales para estudiarla, y antes de firmar irás al notario a resolver dudas de forma gratuita.",
      "## 5. Firma",
      "Normalmente la compraventa y la hipoteca se firman el mismo día, en la misma notaría. En Sol & Hogar coordinamos las fechas con el banco y el vendedor para que todo encaje.",
    ],
  },
  {
    slug: "certificado-energetico",
    titulo: "El certificado energético: qué es y cuándo lo necesitas",
    fecha: "2026-11-04",
    categoria: "Consejos",
    imagen: "/sites/solyhogar/foto-casa-noche.jpg",
    resumen:
      "Es obligatorio para vender o alquilar, y la letra tiene que aparecer en el anuncio. Te explicamos cómo se consigue y cuánto dura.",
    cuerpo: [
      "El certificado de eficiencia energética califica una vivienda con una letra, de la A (la más eficiente) a la G. Indica cuánta energía consume y cuánto CO₂ emite en condiciones normales de uso.",
      "## Cuándo es obligatorio",
      "- Para vender o alquilar una vivienda.",
      "- Desde el momento en que se anuncia: la etiqueta tiene que aparecer en la publicidad.",
      "- En la firma, el vendedor o arrendador entrega una copia al comprador o inquilino.",
      "## Cómo se obtiene",
      "Lo hace un técnico habilitado, como un arquitecto, aparejador o ingeniero. Visita la casa, revisa ventanas, aislamiento, calefacción y agua caliente, y emite el certificado. Después se registra en la Xunta de Galicia.",
      "## Cuánto dura",
      "Tiene una validez de 10 años. Si la calificación es G, la validez es menor, de 5 años. Si haces reformas que mejoren la eficiencia, conviene renovarlo para que refleje la nueva letra.",
      "## Por qué importa",
      "Una buena letra significa facturas más bajas, y los compradores lo tienen cada vez más en cuenta. El certificado incluye además recomendaciones de mejora que pueden ayudarte a vender mejor.",
      "En Sol & Hogar nos encargamos de gestionarlo con técnicos de confianza cuando pones tu casa a la venta.",
    ],
  },
  {
    slug: "documentos-para-vender-tu-vivienda",
    titulo: "Qué documentos necesitas para vender tu vivienda",
    fecha: "2026-12-01",
    categoria: "Consejos",
    imagen: "/sites/solyhogar/foto-firma.jpg",
    resumen:
      "Tener la documentación preparada desde el principio acorta los plazos y da confianza al comprador. Te contamos cuáles son los habituales.",
    cuerpo: [
      "Cuando decides vender tu casa, conviene reunir la documentación antes de empezar a enseñarla. Así evitas retrasos en el momento de la reserva y de la firma.",
      "## Los documentos habituales",
      "- Escritura de propiedad de la vivienda.",
      "- Nota simple actualizada del Registro de la Propiedad.",
      "- Certificado de eficiencia energética, obligatorio para anunciar y vender.",
      "- Último recibo del IBI.",
      "- Certificado de la comunidad de propietarios de estar al corriente de pago.",
      "- Si queda hipoteca, el certificado de deuda pendiente del banco.",
      "Según la comunidad autónoma, pueden pedirse otros documentos, como la cédula de habitabilidad.",
      "## Te ayudamos",
      "En Sol & Hogar revisamos contigo la documentación y nos encargamos de pedir lo que falte, para que llegues a la notaría sin sorpresas.",
    ],
  },
  {
    slug: "preparar-tu-casa-para-las-visitas",
    titulo: "Cómo preparar tu casa para las visitas",
    fecha: "2026-11-20",
    categoria: "Consejos",
    imagen: "/sites/solyhogar/foto-salon-amarillo.jpg",
    resumen:
      "Pequeños cambios hacen que el comprador se imagine viviendo en tu casa. Luz, orden y pocos objetos personales.",
    cuerpo: [
      "La primera impresión cuenta. Antes de abrir la puerta a los compradores, merece la pena dedicar un tiempo a preparar la vivienda.",
      "## Claves para una buena visita",
      "- Abre persianas y cortinas: una casa luminosa parece más amplia.",
      "- Ordena y despeja superficies; guarda objetos personales y fotos.",
      "- Repara pequeños desperfectos, como grifos que gotean o bombillas fundidas.",
      "- Ventila antes de cada visita y cuida la temperatura.",
      "- Si puedes, no estés presente durante la visita: el comprador se siente más libre.",
      "## Fotos que venden",
      "Las fotos son lo primero que ve el comprador. En Sol & Hogar cuidamos el reportaje de cada inmueble para que destaque desde el primer vistazo.",
    ],
  },
];

// Ordenadas de más reciente a más antigua, sin importar el orden de arriba.
export const noticias: Noticia[] = [...lista].sort((a, b) => b.fecha.localeCompare(a.fecha));

export function formatoFecha(fecha: string): string {
  const d = new Date(`${fecha}T12:00:00`);
  return d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
}
