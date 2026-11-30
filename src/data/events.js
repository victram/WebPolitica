// Cronología política de España (y algunos hitos internacionales) desde el año 2000.
// Formato de resultados electorales: [partido, escaños, % voto (opcional), candidato (opcional)]
// scope: 'es' = España, 'int' = internacional

const gen = (total, results, outcome, extra = {}) => ({
  chamber: 'Congreso de los Diputados',
  total,
  majority: Math.floor(total / 2) + 1,
  results,
  outcome,
  ...extra,
});
const parl = (chamber, total, results, outcome, extra = {}) => ({
  chamber,
  total,
  majority: Math.floor(total / 2) + 1,
  results,
  outcome,
  ...extra,
});

export const EVENTS = [
  // ───────────────────────── 2000 ─────────────────────────
  {
    date: '2000-02-22',
    cat: 'atentado',
    title: 'ETA asesina a Fernando Buesa en Vitoria',
    desc: 'Un coche bomba mata al portavoz del PSE en el Parlamento Vasco y a su escolta, el ertzaina Jorge Díez Elorza.',
  },
  {
    date: '2000-03-12',
    cat: 'elecciones',
    title: 'Elecciones generales: mayoría absoluta de Aznar',
    desc: 'El PP gana por segunda vez y obtiene la primera mayoría absoluta de su historia.',
    election: gen(
      350,
      [
        ['PP', 183, 44.5, 'José María Aznar'],
        ['PSOE', 125, 34.2, 'Joaquín Almunia'],
        ['CiU', 15, 4.2],
        ['IU', 8, 5.4],
        ['PNV', 7, 1.5],
        ['CC', 4],
        ['BNG', 3],
        ['Otros', 5],
      ],
      'José María Aznar, investido presidente sin necesidad de apoyos.',
    ),
  },
  {
    date: '2000-03-12',
    cat: 'dimision',
    title: 'Almunia dimite la misma noche electoral',
    desc: 'Tras la derrota, Joaquín Almunia deja la secretaría general del PSOE; se abre un periodo de gestora.',
  },
  {
    date: '2000-05-07',
    cat: 'atentado',
    title: 'ETA asesina al periodista José Luis López de Lacalle',
    desc: 'Columnista de El Mundo y fundador del Foro de Ermua, tiroteado en Andoain.',
  },
  {
    date: '2000-07-22',
    cat: 'gobierno',
    title: 'Zapatero, nuevo secretario general del PSOE',
    desc: 'José Luis Rodríguez Zapatero gana el 35.º Congreso Federal por solo nueve votos a José Bono.',
  },
  {
    date: '2000-11-21',
    cat: 'atentado',
    title: 'ETA asesina a Ernest Lluch',
    desc: 'El exministro socialista de Sanidad es asesinado en el garaje de su casa en Barcelona.',
  },
  {
    date: '2000-12-08',
    cat: 'pacto',
    title: 'Pacto por las Libertades y contra el Terrorismo',
    desc: 'PP y PSOE firman el pacto antiterrorista, base de la posterior Ley de Partidos.',
  },

  // ───────────────────────── 2001 ─────────────────────────
  {
    date: '2001-06-14',
    cat: 'corrupcion',
    title: 'Estalla el caso Gescartera',
    desc: 'La CNMV interviene la agencia de valores con un agujero de unos 88 millones. El escándalo salpica a altos cargos de Hacienda: el secretario de Estado Enrique Giménez-Reyna acaba dimitiendo.',
  },
  {
    date: '2001-09-11',
    cat: 'atentado',
    scope: 'int',
    title: 'Atentados del 11-S en Estados Unidos',
    desc: 'Al Qaeda estrella aviones contra las Torres Gemelas y el Pentágono: casi 3.000 muertos. Arranca la "guerra contra el terror".',
  },

  // ───────────────────────── 2002 ─────────────────────────
  {
    date: '2002-01-01',
    cat: 'gobierno',
    title: 'El euro entra en circulación',
    desc: 'Monedas y billetes en euros sustituyen a la peseta.',
  },
  {
    date: '2002-06-20',
    cat: 'gobierno',
    title: 'Huelga general contra el "decretazo"',
    desc: 'Los sindicatos paran el país contra la reforma de las prestaciones por desempleo, que el Gobierno acabaría rectificando.',
  },
  {
    date: '2002-06-27',
    cat: 'gobierno',
    title: 'Se aprueba la Ley de Partidos',
    desc: 'Permite ilegalizar formaciones que apoyen el terrorismo. En marzo de 2003 el Supremo ilegaliza Batasuna.',
  },
  {
    date: '2002-11-13',
    cat: 'accidente',
    title: 'Catástrofe del Prestige',
    desc: 'El petrolero se parte frente a Galicia y se hunde el 19 de noviembre. Marea negra y fuerte crítica a la gestión del Gobierno ("hilillos de plastilina"). Nace Nunca Máis.',
  },

  // ───────────────────────── 2003 ─────────────────────────
  {
    date: '2003-03-16',
    cat: 'pacto',
    scope: 'int',
    title: 'Foto de las Azores',
    desc: 'Bush, Blair, Aznar y Durão Barroso escenifican el apoyo a la invasión de Irak, que empieza el 20 de marzo pese a masivas protestas en España.',
  },
  {
    date: '2003-05-26',
    cat: 'accidente',
    title: 'Accidente del Yak-42',
    desc: 'Mueren 62 militares españoles que volvían de Afganistán al estrellarse el avión en Turquía. Años después se probaron errores en la identificación de los cadáveres.',
  },
  {
    date: '2003-06-03',
    cat: 'accidente',
    title: 'Accidente de tren de Chinchilla (Albacete)',
    desc: 'Un Talgo y un tren de mercancías chocan frontalmente en vía única: 19 muertos.',
  },
  {
    date: '2003-06-10',
    cat: 'corrupcion',
    title: 'El "Tamayazo" en la Asamblea de Madrid',
    desc: 'Los diputados socialistas Eduardo Tamayo y María Teresa Sáez no acuden a votar e impiden el gobierno de Rafael Simancas. Se repiten las elecciones.',
  },
  {
    date: '2003-09-01',
    cat: 'gobierno',
    title: 'Aznar designa a Rajoy como sucesor',
    desc: 'Mariano Rajoy, elegido por el propio Aznar, es proclamado secretario general y candidato del PP.',
  },
  {
    date: '2003-12-14',
    cat: 'pacto',
    title: 'Pacto del Tinell: nace el tripartito catalán',
    desc: 'PSC, ERC e ICV-EUiA firman el acuerdo de gobierno, que incluye no pactar con el PP.',
  },

  // ───────────────────────── 2004 ─────────────────────────
  {
    date: '2004-03-11',
    cat: 'atentado',
    title: 'Atentados del 11-M en Madrid',
    desc: 'Diez bombas yihadistas en cuatro trenes de Cercanías: 192 muertos y unos 2.000 heridos. El mayor atentado de la historia de España. El Gobierno insistió en la autoría de ETA en los días previos a las elecciones.',
  },
  {
    date: '2004-03-14',
    cat: 'elecciones',
    title: 'Elecciones generales: vuelco y victoria de Zapatero',
    desc: 'Tres días después del 11-M, con una participación del 75,7 %, el PSOE gana contra pronóstico.',
    election: gen(
      350,
      [
        ['PSOE', 164, 42.6, 'José Luis Rodríguez Zapatero'],
        ['PP', 148, 37.7, 'Mariano Rajoy'],
        ['CiU', 10, 3.2],
        ['ERC', 8, 2.5],
        ['PNV', 7, 1.6],
        ['IU', 5, 5.0],
        ['CC', 3],
        ['BNG', 2],
        ['Otros', 3],
      ],
      'Zapatero, investido con apoyos de IU, ERC, CC y BNG.',
    ),
  },
  {
    date: '2004-04-18',
    cat: 'gobierno',
    title: 'Zapatero ordena retirar las tropas de Irak',
    desc: 'Primera decisión del nuevo presidente, el día siguiente a su toma de posesión.',
  },

  // ───────────────────────── 2005 ─────────────────────────
  {
    date: '2005-02-01',
    cat: 'gobierno',
    title: 'El Congreso rechaza el Plan Ibarretxe',
    desc: '313 votos en contra frente a 29 a favor de la propuesta de nuevo estatuto de libre asociación para Euskadi.',
  },
  {
    date: '2005-02-24',
    cat: 'corrupcion',
    title: 'Maragall: "Ustedes tienen un problema, y se llama 3 %"',
    desc: 'En pleno debate por el hundimiento del barrio del Carmel, el president acusa a CiU de cobrar comisiones del 3 % en obra pública. Retira la frase poco después.',
  },
  {
    date: '2005-06-30',
    cat: 'gobierno',
    title: 'España aprueba el matrimonio entre personas del mismo sexo',
    desc: 'Tercer país del mundo en legalizarlo.',
  },
  {
    date: '2005-07-17',
    cat: 'accidente',
    title: 'Incendio de Guadalajara',
    desc: 'Mueren 11 miembros de un retén de extinción en el incendio forestal de Riba de Saelices.',
  },

  // ───────────────────────── 2006 ─────────────────────────
  {
    date: '2006-03-22',
    cat: 'gobierno',
    title: 'ETA declara un "alto el fuego permanente"',
    desc: 'Se abre un proceso de diálogo con el Gobierno de Zapatero.',
  },
  {
    date: '2006-03-29',
    cat: 'corrupcion',
    title: 'Operación Malaya en Marbella',
    desc: 'Detenidos la alcaldesa Marisol Yagüe, el asesor de urbanismo Juan Antonio Roca y decenas de personas. El Gobierno disuelve el Ayuntamiento, caso inédito en democracia.',
  },
  {
    date: '2006-07-03',
    cat: 'accidente',
    title: 'Accidente del metro de Valencia',
    desc: 'Descarrilamiento en la línea 1 junto a la estación de Jesús: 43 muertos. La gestión política del caso y de las víctimas se cuestionó durante años.',
  },
  {
    date: '2006-12-30',
    cat: 'atentado',
    title: 'Atentado de ETA en la T4 de Barajas',
    desc: 'Una furgoneta bomba destruye parte del aparcamiento y mata a dos ciudadanos ecuatorianos. Fin de facto del proceso de paz.',
  },

  // ───────────────────────── 2007 ─────────────────────────
  {
    date: '2007-06-05',
    cat: 'atentado',
    title: 'ETA da por roto el alto el fuego',
    desc: 'La banda anuncia la vuelta a las armas.',
  },
  {
    date: '2007-12-01',
    cat: 'atentado',
    title: 'ETA asesina a dos guardias civiles en Capbreton (Francia)',
    desc: 'Raúl Centeno y Fernando Trapero, en un operativo antiterrorista conjunto.',
  },

  // ───────────────────────── 2008 ─────────────────────────
  {
    date: '2008-03-07',
    cat: 'atentado',
    title: 'ETA asesina a Isaías Carrasco',
    desc: 'Exconcejal socialista de Mondragón, dos días antes de las elecciones generales.',
  },
  {
    date: '2008-03-09',
    cat: 'elecciones',
    title: 'Elecciones generales: Zapatero revalida',
    election: gen(
      350,
      [
        ['PSOE', 169, 43.9, 'José Luis Rodríguez Zapatero'],
        ['PP', 154, 39.9, 'Mariano Rajoy'],
        ['CiU', 10, 3.0],
        ['PNV', 6, 1.2],
        ['ERC', 3],
        ['IU', 2, 3.8],
        ['BNG', 2],
        ['CC', 2],
        ['UPyD', 1, 1.2, 'Rosa Díez'],
        ['Otros', 1],
      ],
      'Zapatero, investido en segunda votación por mayoría simple.',
    ),
  },
  {
    date: '2008-08-20',
    cat: 'accidente',
    title: 'Accidente de Spanair en Barajas',
    desc: 'El vuelo JK5022 se estrella al despegar: 154 muertos y 18 supervivientes.',
  },
  {
    date: '2008-09-15',
    cat: 'gobierno',
    scope: 'int',
    title: 'Quiebra de Lehman Brothers',
    desc: 'Estalla la crisis financiera global. En España se suma al pinchazo de la burbuja inmobiliaria.',
  },

  // ───────────────────────── 2009 ─────────────────────────
  {
    date: '2009-02-06',
    cat: 'corrupcion',
    title: 'Estalla el caso Gürtel',
    desc: 'Detenido Francisco Correa y su red, que obtenía contratos de administraciones del PP a cambio de regalos y comisiones. Origen de la mayor causa de corrupción del PP.',
  },
  {
    date: '2009-07-23',
    cat: 'corrupcion',
    title: 'Caso Palau de la Música',
    desc: 'Registro del Palau. Fèlix Millet confiesa haber desviado millones; parte del dinero acabó en Convergència como comisiones por obra pública.',
  },
  {
    date: '2009-10-27',
    cat: 'corrupcion',
    title: 'Operación Pretoria',
    desc: 'Trama de corrupción urbanística en Santa Coloma de Gramenet. Detenidos el alcalde socialista Bartomeu Muñoz y los exaltos cargos convergentes Macià Alavedra y Lluís Prenafeta.',
  },

  // ───────────────────────── 2010 ─────────────────────────
  {
    date: '2010-05-12',
    cat: 'gobierno',
    title: 'Zapatero anuncia el gran recorte',
    desc: 'Bajo presión europea: rebaja del sueldo de los funcionarios y congelación de pensiones. Giro de la política económica del Gobierno.',
  },
  {
    date: '2010-05-14',
    cat: 'justicia',
    title: 'El juez Baltasar Garzón, suspendido',
    desc: 'El CGPJ lo suspende al ser procesado. En 2012 sería condenado a 11 años de inhabilitación por las escuchas en prisión del caso Gürtel.',
  },
  {
    date: '2010-06-23',
    cat: 'accidente',
    title: 'Accidente ferroviario de Castelldefels',
    desc: 'En la verbena de San Juan, un Euromed arrolla a un grupo de personas que cruzaban las vías en la estación de Platja de Castelldefels: 12 muertos.',
  },
  {
    date: '2010-06-28',
    cat: 'justicia',
    title: 'El Constitucional recorta el Estatut',
    desc: 'Declara inconstitucionales 14 artículos y reinterpreta otros 27. El 10 de julio, manifestación masiva en Barcelona: "Som una nació. Nosaltres decidim". Punto de partida del procés.',
  },
  {
    date: '2010-09-29',
    cat: 'gobierno',
    title: 'Huelga general contra la reforma laboral',
  },

  // ───────────────────────── 2011 ─────────────────────────
  {
    date: '2011-05-15',
    cat: 'gobierno',
    title: 'Movimiento 15-M',
    desc: 'Acampadas en la Puerta del Sol y en plazas de toda España: "No nos representan". Semilla de Podemos y de las candidaturas municipalistas.',
  },
  {
    date: '2011-07-20',
    cat: 'dimision',
    title: 'Francisco Camps dimite',
    desc: 'El presidente valenciano deja el cargo por el caso de los trajes (rama valenciana de Gürtel). Sería absuelto por un jurado en 2012.',
  },
  {
    date: '2011-09-02',
    cat: 'pacto',
    title: 'PSOE y PP reforman el artículo 135 de la Constitución',
    desc: 'Pacto exprés para consagrar la estabilidad presupuestaria y la prioridad del pago de la deuda.',
  },
  {
    date: '2011-10-20',
    cat: 'atentado',
    title: 'ETA anuncia el cese definitivo de la violencia',
    desc: 'Tras 829 asesinatos. Se disolvería formalmente en mayo de 2018.',
  },
  {
    date: '2011-11-20',
    cat: 'elecciones',
    title: 'Elecciones generales: mayoría absoluta de Rajoy',
    desc: 'En plena crisis de deuda, el PSOE obtiene el peor resultado de su historia hasta entonces.',
    election: gen(
      350,
      [
        ['PP', 186, 44.6, 'Mariano Rajoy'],
        ['PSOE', 110, 28.8, 'Alfredo Pérez Rubalcaba'],
        ['CiU', 16, 4.2],
        ['IU', 11, 6.9, 'Cayo Lara'],
        ['Amaiur', 7, 1.4],
        ['UPyD', 5, 4.7],
        ['PNV', 5, 1.3],
        ['ERC', 3],
        ['Otros', 7],
      ],
      'Mariano Rajoy, presidente con mayoría absoluta.',
    ),
  },
  {
    date: '2011-12-29',
    cat: 'corrupcion',
    title: 'Iñaki Urdangarin, imputado en el caso Nóos',
    desc: 'El yerno del rey, investigado por desviar fondos públicos a través del Instituto Nóos. La Casa Real lo aparta de los actos oficiales.',
  },

  // ───────────────────────── 2012 ─────────────────────────
  {
    date: '2012-04-14',
    cat: 'gobierno',
    title: 'La cacería del rey en Botsuana',
    desc: 'Juan Carlos I se rompe la cadera cazando elefantes en plena crisis. El 18 de abril pide perdón: "Lo siento mucho. Me he equivocado y no volverá a ocurrir".',
  },
  {
    date: '2012-05-07',
    cat: 'dimision',
    title: 'Rodrigo Rato dimite como presidente de Bankia',
    desc: 'Dos días después el Estado nacionaliza la entidad, cuya salida a bolsa de 2011 acabaría en los tribunales.',
  },
  {
    date: '2012-06-09',
    cat: 'gobierno',
    title: 'España pide el rescate bancario',
    desc: 'Línea de hasta 100.000 millones del Eurogrupo para sanear las cajas de ahorro.',
  },
  {
    date: '2012-09-11',
    cat: 'gobierno',
    title: 'Diada masiva por la independencia',
    desc: 'Cientos de miles de personas en Barcelona bajo el lema "Catalunya, nou estat d\'Europa". Artur Mas adelanta elecciones.',
  },

  // ───────────────────────── 2013 ─────────────────────────
  {
    date: '2013-01-31',
    cat: 'corrupcion',
    title: 'Los papeles de Bárcenas',
    desc: 'El País publica la supuesta contabilidad B del PP manuscrita por su extesorero, con pagos en sobres a dirigentes. La Audiencia Nacional confirmaría años después la existencia de la caja B.',
  },
  {
    date: '2013-06-27',
    cat: 'justicia',
    title: 'Luis Bárcenas ingresa en prisión',
    desc: 'El extesorero del PP, encarcelado de forma provisional por riesgo de fuga. Tenía cerca de 48 millones en Suiza.',
  },
  {
    date: '2013-07-14',
    cat: 'corrupcion',
    title: '"Luis, sé fuerte"',
    desc: 'El Mundo publica los SMS de apoyo de Rajoy a Bárcenas cuando ya se conocían sus cuentas en Suiza.',
  },
  {
    date: '2013-07-24',
    cat: 'accidente',
    title: 'Accidente del Alvia en Angrois (Santiago)',
    desc: 'El tren descarrila a 179 km/h en una curva limitada a 80: 80 muertos y más de 140 heridos. El juicio (2023-2024) condenó al maquinista y al exdirector de seguridad de Adif.',
  },

  // ───────────────────────── 2014 ─────────────────────────
  {
    date: '2014-05-26',
    cat: 'dimision',
    title: 'Rubalcaba anuncia que deja el PSOE',
    desc: 'Tras el mal resultado de las europeas, en las que Podemos irrumpe con cinco escaños, convoca un congreso extraordinario.',
  },
  {
    date: '2014-06-02',
    cat: 'dimision',
    title: 'Abdica el rey Juan Carlos I',
    desc: 'Tras 39 años de reinado y una sucesión de escándalos. Felipe VI es proclamado rey el 19 de junio.',
  },
  {
    date: '2014-07-13',
    cat: 'gobierno',
    title: 'Pedro Sánchez gana las primarias del PSOE',
    desc: 'Primera elección del secretario general por voto directo de la militancia.',
  },
  {
    date: '2014-07-25',
    cat: 'corrupcion',
    title: 'Jordi Pujol confiesa una fortuna oculta',
    desc: 'El expresident admite que su familia tuvo durante 34 años dinero sin declarar en Andorra. Pierde tratamiento y privilegios de expresident.',
  },
  {
    date: '2014-10-01',
    cat: 'corrupcion',
    title: 'Escándalo de las tarjetas black',
    desc: 'Consejeros y directivos de Caja Madrid y Bankia gastaron 12 millones con tarjetas opacas a Hacienda. Implicados de PP, PSOE, IU, sindicatos y patronal.',
  },
  {
    date: '2014-10-27',
    cat: 'corrupcion',
    title: 'Operación Púnica',
    desc: 'Detenido Francisco Granados, ex número dos de Esperanza Aguirre, por una red de adjudicaciones a cambio de comisiones en ayuntamientos y la Comunidad de Madrid.',
  },
  {
    date: '2014-11-26',
    cat: 'dimision',
    title: 'Dimite la ministra Ana Mato',
    desc: 'Tras ser señalada por el juez como partícipe a título lucrativo de Gürtel por los gastos que pagó la trama a su exmarido.',
  },

  // ───────────────────────── 2015 ─────────────────────────
  {
    date: '2015-04-16',
    cat: 'justicia',
    title: 'Detenido Rodrigo Rato',
    desc: 'El exvicepresidente del Gobierno y exdirector del FMI, investigado por blanqueo y fraude fiscal. Imagen icónica del agente empujándole la cabeza al entrar en el coche.',
  },
  {
    date: '2015-11-13',
    cat: 'atentado',
    scope: 'int',
    title: 'Atentados yihadistas de París',
    desc: 'Ataques del Estado Islámico en la sala Bataclan, terrazas y el Stade de France: 130 muertos.',
  },
  {
    date: '2015-12-20',
    cat: 'elecciones',
    title: 'Generales 2015: fin del bipartidismo',
    desc: 'Irrumpen Podemos y Ciudadanos. Nadie consigue formar gobierno y se repiten las elecciones.',
    election: gen(
      350,
      [
        ['PP', 123, 28.7, 'Mariano Rajoy'],
        ['PSOE', 90, 22.0, 'Pedro Sánchez'],
        ['Podemos', 69, 20.7, 'Pablo Iglesias'],
        ['Cs', 40, 13.9, 'Albert Rivera'],
        ['ERC', 9, 2.4],
        ['DL', 8, 2.3],
        ['PNV', 6, 1.2],
        ['Otros', 5],
      ],
      'Legislatura fallida: primera repetición electoral de la democracia.',
    ),
  },

  // ───────────────────────── 2016 ─────────────────────────
  {
    date: '2016-01-10',
    cat: 'gobierno',
    title: 'Carles Puigdemont, president de la Generalitat',
    desc: 'Artur Mas "da un paso al lado" in extremis para evitar nuevas elecciones.',
  },
  {
    date: '2016-02-24',
    cat: 'pacto',
    title: 'Pacto PSOE-Ciudadanos',
    desc: '"Acuerdo para un Gobierno reformista y de progreso". Sánchez pierde las votaciones de investidura del 2 y 4 de marzo (130 votos a favor).',
  },
  {
    date: '2016-04-15',
    cat: 'dimision',
    title: 'Dimite el ministro José Manuel Soria',
    desc: 'Aparece en los Papeles de Panamá vinculado a sociedades en paraísos fiscales.',
  },
  {
    date: '2016-06-26',
    cat: 'elecciones',
    title: 'Generales 2016 (repetición)',
    election: gen(
      350,
      [
        ['PP', 137, 33.0, 'Mariano Rajoy'],
        ['PSOE', 85, 22.6, 'Pedro Sánchez'],
        ['UP', 71, 21.2, 'Pablo Iglesias'],
        ['Cs', 32, 13.1, 'Albert Rivera'],
        ['ERC', 9, 2.6],
        ['CDC', 8, 2.0],
        ['PNV', 5, 1.2],
        ['Otros', 3],
      ],
      'Rajoy es investido el 29 de octubre con la abstención del PSOE.',
    ),
  },
  {
    date: '2016-10-01',
    cat: 'dimision',
    title: 'Pedro Sánchez dimite tras el Comité Federal',
    desc: 'Bronco Comité Federal en Ferraz: los críticos fuerzan su caída para abstenerse ante Rajoy. Se forma una gestora.',
  },
  {
    date: '2016-10-29',
    cat: 'gobierno',
    title: 'Rajoy, investido con la abstención socialista',
    desc: '170 votos a favor, 111 en contra y 68 abstenciones. Sánchez renuncia a su escaño para no abstenerse.',
  },

  // ───────────────────────── 2017 ─────────────────────────
  {
    date: '2017-02-17',
    cat: 'justicia',
    title: 'Sentencia del caso Nóos',
    desc: 'Urdangarin, condenado a 6 años y 3 meses (rebajados luego por el Supremo a 5 años y 10 meses). La infanta Cristina, absuelta como cooperadora pero condenada como partícipe a título lucrativo.',
  },
  {
    date: '2017-02-23',
    cat: 'justicia',
    title: 'Condenas por las tarjetas black',
    desc: 'Miguel Blesa, 6 años; Rodrigo Rato, 4 años y medio de prisión.',
  },
  {
    date: '2017-04-19',
    cat: 'corrupcion',
    title: 'Operación Lezo: detenido Ignacio González',
    desc: 'El expresidente madrileño, detenido por el saqueo del Canal de Isabel II. Pasa siete meses en prisión provisional.',
  },
  {
    date: '2017-05-21',
    cat: 'gobierno',
    title: 'Sánchez recupera el PSOE',
    desc: 'Gana las primarias a Susana Díaz y Patxi López con el 50,2 % de los votos.',
  },
  {
    date: '2017-06-14',
    cat: 'gobierno',
    title: 'Fracasa la moción de censura de Podemos',
    desc: 'Pablo Iglesias contra Rajoy: 82 votos a favor, 170 en contra y 97 abstenciones.',
  },
  {
    date: '2017-08-17',
    cat: 'atentado',
    title: 'Atentados de Barcelona y Cambrils',
    desc: 'Una furgoneta arrolla a la multitud en La Rambla y horas después hay otro ataque en Cambrils: 16 víctimas mortales. Célula yihadista de Ripoll.',
  },
  {
    date: '2017-09-06',
    cat: 'gobierno',
    title: 'El Parlament aprueba las leyes de desconexión',
    desc: 'Ley del referéndum y ley de transitoriedad, aprobadas saltándose los informes de los letrados. El TC las suspende.',
  },
  {
    date: '2017-09-20',
    cat: 'justicia',
    title: '20-S: registros en la Conselleria de Economía',
    desc: 'La Guardia Civil detiene a altos cargos de la Generalitat. Concentración masiva frente a la conselleria liderada por los "Jordis".',
  },
  {
    date: '2017-10-16',
    cat: 'justicia',
    title: 'Encarcelados Jordi Sànchez y Jordi Cuixart',
    desc: 'Los líderes de la ANC y Òmnium, en prisión provisional por sedición por los hechos del 20-S.',
  },
  {
    date: '2017-10-27',
    cat: 'gobierno',
    title: 'Declaración de independencia y artículo 155',
    desc: 'El Parlament vota la DUI; esa misma tarde el Senado aprueba el 155. Rajoy cesa al Govern y convoca elecciones para el 21-D. Puigdemont se marcha a Bélgica.',
  },
  {
    date: '2017-11-02',
    cat: 'justicia',
    title: 'Junqueras y siete consellers, a prisión',
    desc: 'La Audiencia Nacional envía a prisión provisional al exvicepresident y a varios miembros del Govern cesado.',
  },
  {
    date: '2017-11-03',
    cat: 'justicia',
    title: 'Detenido el comisario Villarejo',
    desc: 'Operación Tándem. Sus grabaciones y encargos alimentarían durante años casos como Kitchen y las cloacas de Interior.',
  },

  // ───────────────────────── 2018 ─────────────────────────
  {
    date: '2018-03-25',
    cat: 'justicia',
    title: 'Puigdemont, detenido en Alemania',
    desc: 'Arrestado en una autopista alemana. La justicia alemana rechazaría entregarlo por rebelión y quedaría libre.',
  },
  {
    date: '2018-04-25',
    cat: 'dimision',
    title: 'Cristina Cifuentes dimite',
    desc: 'La presidenta madrileña cae tras el escándalo de su máster falso y la difusión de un vídeo de 2011 en un supermercado.',
  },
  {
    date: '2018-05-22',
    cat: 'justicia',
    title: 'Detenido Eduardo Zaplana',
    desc: 'El exministro y expresidente valenciano, detenido por presunto cobro de mordidas (caso Erial). Pasaría meses en prisión provisional.',
  },
  {
    date: '2018-05-24',
    cat: 'justicia',
    title: 'Sentencia de Gürtel: el PP, condenado',
    desc: 'La Audiencia Nacional condena al PP como partícipe a título lucrativo y pone en duda la credibilidad de Rajoy como testigo. Bárcenas, 33 años; Correa, 51 años.',
  },
  {
    date: '2018-06-01',
    cat: 'gobierno',
    title: 'Moción de censura: cae Rajoy, llega Sánchez',
    desc: 'Primera moción de censura que triunfa en democracia: 180 votos a favor (PSOE, Podemos, ERC, PNV, PDeCAT, Bildu, Compromís, NC).',
  },
  {
    date: '2018-06-05',
    cat: 'dimision',
    title: 'Rajoy deja la presidencia del PP',
    desc: 'Vuelve a su plaza de registrador de la propiedad.',
  },
  {
    date: '2018-06-13',
    cat: 'dimision',
    title: 'Màxim Huerta dimite a la semana de ser ministro',
    desc: 'El ministro de Cultura cae por un fraude fiscal antiguo con Hacienda. Fue el ministro más breve de la democracia.',
  },
  {
    date: '2018-06-18',
    cat: 'justicia',
    title: 'Urdangarin ingresa en la prisión de Brieva',
    desc: 'Primer miembro de la familia real (por matrimonio) en entrar en prisión.',
  },
  {
    date: '2018-07-21',
    cat: 'gobierno',
    title: 'Pablo Casado, presidente del PP',
    desc: 'Gana las primarias a Soraya Sáenz de Santamaría en el congreso extraordinario.',
  },
  {
    date: '2018-09-11',
    cat: 'dimision',
    title: 'Dimite la ministra de Sanidad, Carmen Montón',
    desc: 'Por irregularidades en su máster de la Universidad Rey Juan Carlos.',
  },
  {
    date: '2018-10-25',
    cat: 'justicia',
    title: 'Rodrigo Rato entra en prisión',
    desc: 'Tras confirmar el Supremo su condena por las tarjetas black. Ingresa en Soto del Real.',
  },

  // ───────────────────────── 2019 ─────────────────────────
  {
    date: '2019-01-16',
    cat: 'pacto',
    title: 'Pacto PP-Cs con el apoyo de Vox en Andalucía',
    desc: 'Juanma Moreno es investido presidente. Primer acuerdo en el que Vox resulta decisivo.',
  },
  {
    date: '2019-02-12',
    cat: 'justicia',
    title: 'Empieza el juicio del procés en el Supremo',
    desc: 'Doce acusados, entre ellos Junqueras, los Jordis y Carme Forcadell. Retransmitido en directo.',
  },
  {
    date: '2019-02-13',
    cat: 'gobierno',
    title: 'Los independentistas tumban los Presupuestos',
    desc: 'Dos días después, Sánchez convoca elecciones generales para el 28 de abril.',
  },
  {
    date: '2019-04-28',
    cat: 'elecciones',
    title: 'Generales de abril de 2019',
    desc: 'Vox entra en el Congreso. El PP se hunde a su peor resultado.',
    election: gen(
      350,
      [
        ['PSOE', 123, 28.7, 'Pedro Sánchez'],
        ['PP', 66, 16.7, 'Pablo Casado'],
        ['Cs', 57, 15.9, 'Albert Rivera'],
        ['UP', 42, 14.3, 'Pablo Iglesias'],
        ['Vox', 24, 10.3, 'Santiago Abascal'],
        ['ERC', 15, 3.9],
        ['JxCat', 7, 1.9],
        ['PNV', 6, 1.5],
        ['Bildu', 4, 1.0],
        ['Otros', 6],
      ],
      'Sánchez fracasa en la investidura de julio (124 sí): nueva repetición electoral.',
    ),
  },
  {
    date: '2019-10-14',
    cat: 'justicia',
    title: 'Sentencia del procés',
    desc: 'El Supremo condena por sedición (no rebelión) a nueve líderes independentistas. Junqueras, 13 años de prisión. Fuertes disturbios en Cataluña durante días.',
  },
  {
    date: '2019-10-24',
    cat: 'gobierno',
    title: 'Exhumación de Franco',
    desc: 'Los restos del dictador salen del Valle de los Caídos y se trasladan al cementerio de Mingorrubio.',
  },
  {
    date: '2019-11-10',
    cat: 'elecciones',
    title: 'Generales de noviembre de 2019',
    desc: 'Vox se convierte en tercera fuerza y Ciudadanos se desploma.',
    election: gen(
      350,
      [
        ['PSOE', 120, 28.0, 'Pedro Sánchez'],
        ['PP', 89, 20.8, 'Pablo Casado'],
        ['Vox', 52, 15.1, 'Santiago Abascal'],
        ['UP', 35, 12.9, 'Pablo Iglesias'],
        ['ERC', 13, 3.6],
        ['Cs', 10, 6.8, 'Albert Rivera'],
        ['JxCat', 8, 2.2],
        ['PNV', 6, 1.6],
        ['Bildu', 5, 1.1],
        ['MasPais', 3, 2.4, 'Íñigo Errejón'],
        ['Otros', 9],
      ],
      'Primer gobierno de coalición desde la II República (PSOE-UP).',
    ),
  },
  {
    date: '2019-11-11',
    cat: 'dimision',
    title: 'Albert Rivera dimite y deja la política',
    desc: 'Ciudadanos pasa de 57 a 10 escaños en seis meses.',
  },
  {
    date: '2019-11-12',
    cat: 'pacto',
    title: 'Preacuerdo PSOE-Unidas Podemos',
    desc: 'El abrazo de Sánchez e Iglesias 48 horas después de las elecciones, para un gobierno de coalición.',
  },
  {
    date: '2019-11-19',
    cat: 'justicia',
    title: 'Sentencia de los ERE de Andalucía',
    desc: 'Mayor caso de corrupción por cuantía (680 millones en ayudas sin control). Griñán, 6 años de prisión; Chaves, 9 de inhabilitación. En 2024 el Constitucional anuló parcialmente las condenas.',
  },

  // ───────────────────────── 2020 ─────────────────────────
  {
    date: '2020-01-07',
    cat: 'gobierno',
    title: 'Sánchez, investido: primer gobierno de coalición',
    desc: '167 votos a favor, 165 en contra y 18 abstenciones (ERC y Bildu se abstienen). Pablo Iglesias, vicepresidente segundo.',
  },
  {
    date: '2020-03-14',
    cat: 'gobierno',
    title: 'Estado de alarma por la COVID-19',
    desc: 'Confinamiento domiciliario de toda la población. El TC declararía después inconstitucional parte del decreto.',
  },
  {
    date: '2020-08-03',
    cat: 'gobierno',
    title: 'Juan Carlos I se marcha a Abu Dabi',
    desc: 'El rey emérito abandona España en plena investigación sobre su fortuna en el extranjero. Las causas se archivarían en 2022.',
  },
  {
    date: '2020-09-28',
    cat: 'justicia',
    title: 'Quim Torra, inhabilitado',
    desc: 'El Supremo confirma su inhabilitación por desobediencia (una pancarta en el balcón del Palau). Pierde la presidencia.',
  },
  {
    date: '2020-10-22',
    cat: 'gobierno',
    title: 'Fracasa la moción de censura de Vox',
    desc: 'Santiago Abascal contra Sánchez: solo 52 votos a favor y 298 en contra. Casado rompe con Vox en su discurso.',
  },

  // ───────────────────────── 2021 ─────────────────────────
  {
    date: '2021-05-04',
    cat: 'dimision',
    title: 'Pablo Iglesias deja todos sus cargos',
    desc: '"Dejo todos mis cargos, dejo la política entendida como política de partido e institucional."',
  },
  {
    date: '2021-06-22',
    cat: 'gobierno',
    title: 'Indultos a los presos del procés',
    desc: 'El Consejo de Ministros indulta parcialmente a los nueve condenados, que salen de prisión al día siguiente.',
  },
  {
    date: '2021-07-10',
    cat: 'dimision',
    title: 'Gran remodelación del Gobierno',
    desc: 'Salen Carmen Calvo, José Luis Ábalos, Iván Redondo (jefe de gabinete) e Isabel Celaá, entre otros.',
  },
  {
    date: '2021-09-19',
    cat: 'accidente',
    title: 'Erupción del volcán de La Palma',
    desc: '85 días de erupción en Cumbre Vieja: más de 1.600 edificaciones destruidas.',
  },

  // ───────────────────────── 2022 ─────────────────────────
  {
    date: '2022-03-10',
    cat: 'pacto',
    title: 'Primer gobierno autonómico PP-Vox',
    desc: 'En Castilla y León, Alfonso Fernández Mañueco pacta con Vox, que entra en un gobierno por primera vez: Juan García-Gallardo, vicepresidente.',
  },
  {
    date: '2022-02-17',
    cat: 'dimision',
    title: 'Guerra Casado-Ayuso: cae Pablo Casado',
    desc: 'Casado acusa a Ayuso de favorecer un contrato de mascarillas con comisión para su hermano; ella denuncia espionaje. En una semana Casado pierde el apoyo del partido. Feijóo es elegido presidente del PP el 2 de abril.',
  },
  {
    date: '2022-02-24',
    cat: 'atentado',
    scope: 'int',
    title: 'Rusia invade Ucrania',
    desc: 'Mayor guerra en Europa desde 1945. Sanciones a Rusia y crisis energética.',
  },
  {
    date: '2022-04-18',
    cat: 'gobierno',
    title: 'Caso Pegasus / CatalanGate',
    desc: 'Citizen Lab revela el espionaje a decenas de independentistas. Después se sabe que también se infectaron los móviles de Sánchez y Robles. La directora del CNI, Paz Esteban, es destituida el 10 de mayo.',
  },
  {
    date: '2022-06-24',
    cat: 'accidente',
    title: 'Tragedia en la valla de Melilla',
    desc: 'Al menos 23 migrantes mueren en un salto masivo en el paso de Barrio Chino, según Marruecos; las ONG elevan la cifra.',
  },
  {
    date: '2022-12-22',
    cat: 'gobierno',
    title: 'Derogación de la sedición y reforma de la malversación',
    desc: 'El Congreso suprime el delito de sedición y rebaja la malversación sin ánimo de lucro, en negociación con ERC.',
  },

  // ───────────────────────── 2023 ─────────────────────────
  {
    date: '2023-05-29',
    cat: 'gobierno',
    title: 'Sánchez adelanta las elecciones generales',
    desc: 'Tras la fuerte derrota del PSOE en las municipales y autonómicas del 28 de mayo, disuelve las Cortes y convoca generales para el 23 de julio.',
  },
  {
    date: '2023-06-13',
    cat: 'pacto',
    title: 'Pactos PP-Vox en las comunidades',
    desc: 'Primero en la Comunitat Valenciana (Carlos Mazón) y luego en Aragón, Extremadura y Murcia, el PP incorpora a Vox a sus gobiernos autonómicos.',
  },
  {
    date: '2023-07-23',
    cat: 'elecciones',
    title: 'Generales 2023: gana Feijóo, gobierna Sánchez',
    desc: 'El PP es primera fuerza pero no suma mayoría con Vox.',
    election: gen(
      350,
      [
        ['PP', 137, 33.1, 'Alberto Núñez Feijóo'],
        ['PSOE', 121, 31.7, 'Pedro Sánchez'],
        ['Vox', 33, 12.4, 'Santiago Abascal'],
        ['Sumar', 31, 12.3, 'Yolanda Díaz'],
        ['ERC', 7, 1.9],
        ['Junts', 7, 1.6],
        ['Bildu', 6, 1.4],
        ['PNV', 5, 1.1],
        ['Otros', 3],
      ],
      'Feijóo pierde su investidura (172 sí); Sánchez es investido con 179 votos tras pactar la amnistía con Junts.',
    ),
  },
  {
    date: '2023-08-17',
    cat: 'pacto',
    title: 'Francina Armengol, presidenta del Congreso',
    desc: 'Con los votos de Junts y ERC, primer anticipo de la mayoría de investidura.',
  },
  {
    date: '2023-09-27',
    cat: 'gobierno',
    title: 'Investidura fallida de Feijóo',
    desc: '172 votos a favor (PP, Vox, UPN, CC) frente a 178 en contra.',
  },
  {
    date: '2023-11-09',
    cat: 'pacto',
    title: 'Acuerdo PSOE-Junts en Bruselas',
    desc: 'Ley de amnistía a cambio de los votos de Junts, con un verificador internacional. Protestas diarias frente a la sede del PSOE en Ferraz.',
  },
  {
    date: '2023-11-16',
    cat: 'gobierno',
    title: 'Sánchez, investido por tercera vez',
    desc: '179 votos a favor (PSOE, Sumar, ERC, Junts, Bildu, PNV, BNG, CC) y 171 en contra.',
  },

  // ───────────────────────── 2024 ─────────────────────────
  {
    date: '2024-02-20',
    cat: 'corrupcion',
    title: 'Estalla el caso Koldo',
    desc: 'Detenido Koldo García, exasesor de José Luis Ábalos, por presuntas comisiones en contratos de mascarillas durante la pandemia. Ábalos se niega a dejar el escaño y pasa al Grupo Mixto.',
  },
  {
    date: '2024-04-24',
    cat: 'gobierno',
    title: 'La carta de Sánchez: cinco días de reflexión',
    desc: 'Tras abrirse una investigación judicial a su esposa, Begoña Gómez, Sánchez suspende su agenda y plantea dimitir. El 29 de abril anuncia que sigue.',
  },
  {
    date: '2024-05-30',
    cat: 'gobierno',
    title: 'Aprobada la Ley de Amnistía',
    desc: 'El Congreso la aprueba definitivamente con 177 votos a favor. Entra en vigor en junio.',
  },
  {
    date: '2024-07-11',
    cat: 'pacto',
    title: 'Vox rompe los gobiernos autonómicos con el PP',
    desc: 'Por el reparto de menores migrantes, Vox sale de los gobiernos de Valencia, Aragón, Murcia, Extremadura y Castilla y León.',
  },
  {
    date: '2024-08-08',
    cat: 'gobierno',
    title: 'Illa, investido; Puigdemont aparece y vuelve a huir',
    desc: 'Puigdemont da un breve mitin en Barcelona pese a la orden de detención y se escabulle de nuevo, mientras Salvador Illa es investido president.',
  },
  {
    date: '2024-10-16',
    cat: 'justicia',
    title: 'El Supremo investiga al fiscal general del Estado',
    desc: 'Álvaro García Ortiz, imputado por revelación de secretos en relación con la pareja de Isabel Díaz Ayuso. Primer fiscal general investigado.',
  },
  {
    date: '2024-10-24',
    cat: 'dimision',
    title: 'Íñigo Errejón dimite',
    desc: 'El portavoz de Sumar deja la política tras denuncias por violencia machista y acoso sexual.',
  },
  {
    date: '2024-10-29',
    cat: 'accidente',
    title: 'DANA de Valencia',
    desc: 'Inundaciones catastróficas en la provincia de Valencia: más de 220 muertos. Duras críticas a la gestión de la Generalitat de Carlos Mazón, cuya alerta llegó a los móviles a las 20:11.',
  },
  {
    date: '2024-11-21',
    cat: 'corrupcion',
    title: 'Declaración de Víctor de Aldama',
    desc: 'El comisionista del caso Koldo dice ante el juez haber pagado a Ábalos, Koldo y Santos Cerdán y salpica a otros miembros del Gobierno, que lo niegan.',
  },

  // ───────────────────────── 2025 ─────────────────────────
  {
    date: '2025-04-28',
    cat: 'accidente',
    title: 'Gran apagón en la península ibérica',
    desc: 'Cero eléctrico en toda España y Portugal durante horas. Debate político sobre el modelo energético y la responsabilidad de REE.',
  },
  {
    date: '2025-06-12',
    cat: 'dimision',
    title: 'Santos Cerdán dimite como número tres del PSOE',
    desc: 'Un informe de la UCO lo sitúa en el centro del cobro de comisiones por obra pública junto a Ábalos y Koldo. Sánchez pide perdón.',
  },
  {
    date: '2025-06-30',
    cat: 'justicia',
    title: 'Santos Cerdán, a prisión provisional',
    desc: 'El juez del Supremo lo envía a prisión por riesgo de destrucción de pruebas. Saldría en noviembre.',
  },
  {
    date: '2025-07-16',
    cat: 'corrupcion',
    title: 'Caso Montoro',
    desc: 'Se conoce la imputación del exministro de Hacienda Cristóbal Montoro por, presuntamente, legislar a medida de empresas que pagaban a su antiguo despacho, Equipo Económico.',
  },
  {
    date: '2025-10-27',
    cat: 'pacto',
    title: 'Junts rompe con el PSOE',
    desc: 'Puigdemont anuncia el fin de la colaboración con el Gobierno, que se queda sin mayoría parlamentaria estable.',
  },
  {
    date: '2025-11-03',
    cat: 'dimision',
    title: 'Carlos Mazón dimite',
    desc: 'Un año después de la DANA, el president valenciano renuncia. Le sucede Juanfran Pérez Llorca con apoyo de Vox.',
  },
  {
    date: '2025-11-20',
    cat: 'justicia',
    title: 'Condenado el fiscal general del Estado',
    desc: 'El Supremo condena a Álvaro García Ortiz a dos años de inhabilitación por revelación de datos. Primer fiscal general condenado; dimite días después.',
  },
  {
    date: '2025-11-27',
    cat: 'justicia',
    title: 'Ábalos y Koldo, en prisión provisional',
    desc: 'El Supremo envía a prisión al exministro y a su exasesor por riesgo de fuga ante la proximidad del juicio por las mascarillas.',
  },

  // ───────────────────────── 2026 ─────────────────────────
  {
    date: '2026-01-03',
    cat: 'gobierno',
    scope: 'int',
    title: 'EE. UU. captura a Nicolás Maduro',
    desc: 'Una operación militar estadounidense en Caracas detiene al presidente venezolano y lo traslada a Nueva York para ser juzgado.',
  },
  {
    date: '2026-01-18',
    cat: 'accidente',
    title: 'Accidente ferroviario de Adamuz (Córdoba)',
    desc: 'Un tren de alta velocidad descarrila e invade la vía contigua, donde choca con otro que circulaba en sentido contrario: más de 40 muertos. El peor accidente ferroviario desde Angrois; abre un fuerte debate sobre el mantenimiento de la red.',
  },
  {
    date: '2026-01-20',
    cat: 'accidente',
    title: 'Accidente de Rodalies en Gelida',
    desc: 'Un muro se desploma sobre la vía y provoca el descarrilamiento de un tren de Rodalies: muere un maquinista en prácticas. Colapso del servicio en Cataluña durante días.',
  },
];
