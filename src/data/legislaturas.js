// Propuestas electorales y balance de cada legislatura.
//
// - `election`: fecha de las generales que abren la legislatura (debe coincidir con
//   un hecho de la cronología). Justo después de ese hecho se muestran las propuestas.
// - `end`: fecha en que termina la legislatura. Justo antes se muestra el balance.
// - `proposals`: propuestas principales de los dos grandes partidos (no todo el programa).
// - `balance`: qué hizo el ganador con sus propuestas. Estado: 'si' | 'parcial' | 'no'.
//   Las legislaturas sin gobierno salido de las urnas (2015-16 y abril-nov 2019) no llevan balance.
// - `news`: las tres noticias más importantes de la legislatura (fechas de hechos de la cronología).
// - `sources`: de dónde salen los datos. Conviene contrastarlos antes de citarlos.

export const LEGISLATURAS = [
  {
    id: 'VII',
    election: '2000-03-12',
    end: '2004-03-14',
    winner: 'PP',
    proposals: [
      {
        party: 'PP',
        leader: 'José María Aznar',
        items: [
          'Nueva rebaja del IRPF',
          'Crear 1,4 millones de empleos',
          'Equilibrio presupuestario, con superávit en 2002',
          'Plan Hidrológico Nacional con el trasvase del Ebro',
          'Cerrar las transferencias a las comunidades autónomas',
        ],
      },
      {
        party: 'PSOE',
        leader: 'Joaquín Almunia',
        items: [
          'Subir las pensiones mínimas y no contributivas en 2000',
          'Empleo, formación o prácticas para los parados menores de 30 años',
          '200.000 pisos de alquiler para jóvenes',
          'Máximo de 22 alumnos por aula',
          'Cierre escalonado de las nucleares en 15 años',
        ],
      },
    ],
    balance: [
      { text: 'Nueva rebaja del IRPF', status: 'si', note: 'Reforma del IRPF en vigor desde 2003.' },
      { text: 'Crear 1,4 millones de empleos', status: 'si', note: 'El empleo creció por encima de esa cifra.' },
      { text: 'Cerrar las transferencias', status: 'si', note: 'La sanidad pasa a todas las comunidades en 2002.' },
      { text: 'Superávit en 2002', status: 'parcial', note: 'Ley de Estabilidad Presupuestaria (2001); cuentas casi en equilibrio.' },
      { text: 'Trasvase del Ebro', status: 'no', note: 'El Plan Hidrológico se aprueba en 2001, pero el trasvase no se construye.' },
    ],
    news: ['2002-11-13', '2003-03-16', '2004-03-11'],
    sources: [
      'https://jse.org/wp-content/uploads/2017/02/GENERALES_2000.pdf',
      'https://jmaznar.es/wp-content/uploads/2021/12/02003A2003.pdf',
      'https://jmaznar.es/wp-content/uploads/2021/12/00895A0895.pdf',
      'https://www.congreso.es/public_oficiales/L7/CONG/DS/PL/PL_002.PDF',
    ],
  },
  {
    id: 'VIII',
    election: '2004-03-14',
    end: '2008-03-09',
    winner: 'PSOE',
    proposals: [
      {
        party: 'PSOE',
        leader: 'José Luis Rodríguez Zapatero',
        items: [
          'Retirar las tropas españolas de Irak',
          'Ministerio de Vivienda y plan de choque',
          'Subir el salario mínimo a 600 euros',
          'Matrimonio entre personas del mismo sexo',
          'Derogar el trasvase del Ebro',
          'Reformar el Senado',
        ],
      },
      {
        party: 'PP',
        leader: 'Mariano Rajoy',
        items: [
          'Continuidad de la política económica de Aznar',
          'Mantener el Plan Hidrológico y el trasvase del Ebro',
          'Presentarse como garantía de estabilidad y unidad de España',
        ],
      },
    ],
    balance: [
      { text: 'Retirar las tropas de Irak', status: 'si', note: 'Primera decisión del Gobierno, en abril de 2004.' },
      { text: 'Ministerio de Vivienda', status: 'si', note: 'Se crea en 2004.' },
      { text: 'Salario mínimo a 600 euros', status: 'si', note: 'De 460 € en 2004 a 600 € en 2008.' },
      { text: 'Matrimonio igualitario', status: 'si', note: 'Aprobado en 2005.' },
      { text: 'Derogar el trasvase del Ebro', status: 'si', note: 'Sustituido por el programa AGUA.' },
      { text: 'Reformar el Senado', status: 'no', note: 'Requería reforma constitucional; no se hizo.' },
    ],
    news: ['2004-04-18', '2005-06-30', '2006-12-30'],
    sources: [
      'https://www.psoe.es/media-content/2015/03/Programa-Electoral-Generales-2004.pdf',
      'https://idpbarcelona.net/docs/public/iccaa/2004/elecciones_2004.pdf',
      'https://www.publico.es/politica/zapatero-pone-10.html',
      'https://www.congreso.es/public_oficiales/L8/CONG/DS/PL/PL_088.PDF',
      'https://www.congreso.es/public_oficiales/L8/CONG/DS/PL/PL_002.PDF',
    ],
  },
  {
    id: 'IX',
    election: '2008-03-09',
    end: '2011-11-20',
    winner: 'PSOE',
    proposals: [
      {
        party: 'PSOE',
        leader: 'José Luis Rodríguez Zapatero',
        items: [
          'Alcanzar el pleno empleo',
          'Deducción de 400 euros en el IRPF',
          'Crear dos millones de empleos',
          'Ampliar el permiso de paternidad a cuatro semanas',
          'Ley de igualdad salarial entre hombres y mujeres',
        ],
      },
      {
        party: 'PP',
        leader: 'Mariano Rajoy',
        items: [
          'Que no paguen IRPF quienes ganen 16.000 euros o menos',
          'Contrato de integración para inmigrantes',
          'Agencia de Inmigración y Empleo',
          'Menos retenciones de IRPF a las mujeres trabajadoras',
          'Alcanzar el pleno empleo',
        ],
      },
    ],
    balance: [
      { text: 'Deducción de 400 euros', status: 'parcial', note: 'Se aplicó en 2008 y se retiró con los recortes de 2010.' },
      { text: 'Pleno empleo', status: 'no', note: 'La crisis disparó el paro.' },
      { text: 'Dos millones de empleos', status: 'no', note: 'El paro aumentó en unos dos millones de personas.' },
      { text: 'Permiso de paternidad de cuatro semanas', status: 'parcial', note: 'Se aprobó, pero su aplicación se aplazó por la crisis.' },
      { text: 'Ley de igualdad salarial', status: 'no', note: 'Su tramitación se interrumpió.' },
    ],
    news: ['2008-09-15', '2010-05-12', '2011-05-15'],
    sources: [
      'https://www.jse.org/wp-content/uploads/2017/02/Generales_2008.pdf',
      'https://www.lamoncloa.gob.es/presidente/intervenciones/paginas/2008/prsp20080408.aspx',
      'https://maldita.es/malditahemeroteca/20201008/promesas-creacion-empleo-gobiernos-de-espana/',
      'https://www.socialwatch.org/sites/default/files/espana2012_esp.pdf',
      'https://www.libertaddigital.com/opinion/2007-11-18/isabel-duran-rajoy-el-futuro-5195503/',
      'https://expatica.com/es/general/pp-pledges-integration-contract-for-immigrants-39887',
      'https://www.ultimahora.es/noticias/nacional/2006/10/08/523177/rajoy-presenta-cien-medidas-para-tratar-inmigracion-forma-ordenada-legal.html',
      'https://www.pp.es/storage/2013/11/3172-20100726142503.pdf',
    ],
  },
  {
    id: 'X',
    election: '2011-11-20',
    end: '2015-12-20',
    winner: 'PP',
    proposals: [
      {
        party: 'PP',
        leader: 'Mariano Rajoy',
        items: [
          'No subir los impuestos',
          'Crear 3,5 millones de empleos',
          'Reforma laboral',
          'No recortar en sanidad, educación ni desempleo',
          'No introducir el copago sanitario',
          'IVA superreducido para comprar vivienda',
        ],
      },
      {
        party: 'PSOE',
        leader: 'Alfredo Pérez Rubalcaba',
        items: [
          'Impuesto a las grandes fortunas',
          'Tasa a la banca para crear empleo',
          'Reforma de la ley electoral',
          'Dación en pago y más vivienda en alquiler',
        ],
      },
    ],
    balance: [
      { text: 'No subir los impuestos', status: 'no', note: 'Subidas del IRPF (2011) y del IVA (2012); rebaja al final de la legislatura.' },
      { text: '3,5 millones de empleos', status: 'no', note: 'Muy lejos: al acabar la legislatura el empleo apenas había recuperado el nivel de 2011.' },
      { text: 'Reforma laboral', status: 'si', note: 'Aprobada en 2012.' },
      { text: 'No recortar en sanidad y educación', status: 'no', note: 'Recortes de 2012.' },
      { text: 'Sin copago sanitario', status: 'no', note: 'Copago farmacéutico para pensionistas desde 2012.' },
      { text: 'Rebajar los impuestos de la vivienda', status: 'no', note: 'El propio PP lo reconoce como incumplido.' },
    ],
    news: ['2012-06-09', '2013-01-31', '2014-06-02'],
    sources: [
      'https://www.pp.es/storage/2013/11/5740-20111031144516.pdf',
      'https://www.publico.es/espana/veces-rajoy-nego-subida-impuestos.html',
      'https://www.publico.es/espana/tres-anos-y-medio-prometiendo.html',
      'https://www.cidob.org/ca/lider-politico/mariano-rajoy-brey',
      'https://www.idealista.com/news/taxonomy/term/21799',
      'https://nuevatribuna.publico.es/media/nuevatribuna/files/2011/07/28/progresando-con-la-izquierda.pdf',
      'https://www.idealista.com/news/comment/342959',
      'https://www.idealista.com/news/node/356113',
    ],
  },
  {
    id: 'XI',
    election: '2015-12-20',
    end: '2016-06-26',
    winner: null,
    note: 'Legislatura sin gobierno: nadie logró la investidura y se repitieron las elecciones.',
    proposals: [
      {
        party: 'PP',
        leader: 'Mariano Rajoy',
        items: [
          '20 millones de personas trabajando en 2020',
          'Crear 3 millones de empleos',
          'Bajar el IRPF: tipo mínimo del 17 % y máximo del 43 %',
          'Ampliar a cuatro años la tarifa plana de 500 € en los contratos indefinidos',
          'Sin IRPF para quien siga trabajando tras la edad de jubilación',
        ],
      },
      {
        party: 'PSOE',
        leader: 'Pedro Sánchez',
        items: [
          'Derogar la reforma laboral',
          'Salario mínimo de 1.000 euros',
          'Educación obligatoria hasta los 18 años',
          'Derogar la «ley mordaza»',
          'Financiación educativa del 5 % del PIB',
        ],
      },
    ],
    balance: null,
    news: [],
    sources: [
      'https://www.pp.es/storage/2015/12/primero_las_personas.pdf',
      'https://www.publico.es/politica/rajoy-propone-crear-millones-empleos.html',
      'https://www.rrhhdigital.com/secciones/actualidad/114124/Rajoy-promete-bajar-por-tercera-vez-el-IRPF/',
      'https://www.legaltoday.com/?p=32804',
      'https://www.publico.es/politica/programa-del-psoe-20-d.html',
      'https://www.elsaltodiario.com/opinion/si-nos-prometieron-derogar-la-reforma-laboral-por-que-no-la-han-derogado',
      'https://maldita.es/malditahemeroteca/20241003/sanchez-2015-derogar-ley-mordaza',
    ],
  },
  {
    id: 'XII',
    election: '2016-06-26',
    end: '2019-04-28',
    winner: 'PP',
    note: 'Rajoy cae en la moción de censura de junio de 2018 y gobierna Pedro Sánchez hasta las elecciones.',
    proposals: [
      {
        party: 'PP',
        leader: 'Mariano Rajoy',
        items: [
          'Bajar dos puntos el IRPF (del 19 % al 17 % y del 45 % al 43 %)',
          'Bajar el Impuesto de Sociedades',
          'Exentos los primeros 500 € de cotización de los nuevos indefinidos',
          'Sin IRPF el primer año para quien encuentre su primer empleo',
          'Dos millones más de personas trabajando',
        ],
      },
      {
        party: 'PSOE',
        leader: 'Pedro Sánchez',
        items: [
          'Ingreso mínimo vital para los hogares sin ingresos',
          'Reformar el Servicio Exterior',
          'Recuperar la cooperación al desarrollo',
        ],
      },
    ],
    balance: [
      { text: 'Bajar dos puntos el IRPF', status: 'no', note: 'No se aplicó la bajada general.' },
      { text: 'Bajar el Impuesto de Sociedades', status: 'no', note: 'El tipo general se mantuvo en el 25 %.' },
    ],
    news: ['2017-10-27', '2018-05-24', '2018-06-01'],
    sources: [
      'https://www.pp.es/storage/2016/06/16.06.04_26_medidas_para_el_26j.pdf',
      'https://www.publico.es/politica/rajoy-dice-generalitat-encontrado-lealtad-gobierno-madrid-cup.html',
      'https://www.pp.es/storage/2016/06/16.06.04_rajoy_presentacion_programa_electoral_barcelona.pdf',
      'https://er.cies.iscte-iul.pt/sites/default/dfiles/ES_2016_PSOE.pdf',
      'https://thediplomatinspain.com/2016/06/16/reformar-el-servicio-exterior-y-recuperar-el-peso-de-espana-ejes-del-psoe-para-el-26-j',
    ],
  },
  {
    id: 'XIII',
    election: '2019-04-28',
    end: '2019-11-10',
    winner: null,
    note: 'Legislatura sin gobierno: Sánchez no logró la investidura y se repitieron las elecciones.',
    proposals: [
      {
        party: 'PSOE',
        leader: 'Pedro Sánchez',
        items: [
          'Exhumar a Franco del Valle de los Caídos',
          'Permisos de paternidad y maternidad iguales e intransferibles',
          'Nuevo Estatuto de los Trabajadores',
          'Renta para los hogares sin ingresos',
          'Ciencia: 3 % del PIB en investigación',
        ],
      },
      {
        party: 'PP',
        leader: 'Pablo Casado',
        items: [
          'Aplicar el 155 en Cataluña el tiempo necesario',
          'IRPF máximo por debajo del 40 % y Sociedades por debajo del 20 %',
          'Suprimir Patrimonio y Sucesiones entre familiares',
          'Tarifa plana de autónomos de tres años',
          'Ampliar la prisión permanente revisable',
        ],
      },
    ],
    balance: null,
    news: [],
    sources: [
      'https://www.elindependiente.com/?p=446662',
      'https://www.elindependiente.com/politica/2019/04/22/las-diez-medidas-clave-del-programa-electoral-del-pp/amp/',
    ],
  },
  {
    id: 'XIV',
    election: '2019-11-10',
    end: '2023-07-23',
    winner: 'PSOE',
    proposals: [
      {
        party: 'PSOE',
        leader: 'Pedro Sánchez',
        items: [
          'Derogar la reforma laboral del PP',
          'Salario mínimo al 60 % del salario medio',
          'Prohibir las amnistías fiscales',
          'Ingreso mínimo vital',
          'Permisos de paternidad y maternidad iguales',
          'Nuevo Estatuto de los Trabajadores',
        ],
      },
      {
        party: 'PP',
        leader: 'Pablo Casado',
        items: [
          'Aplicar el 155 en Cataluña',
          'Bajar el IRPF y el Impuesto de Sociedades',
          'Suprimir Patrimonio y Sucesiones entre familiares',
          'Tipificar como delito la convocatoria de consultas ilegales',
        ],
      },
    ],
    balance: [
      { text: 'Derogar la reforma laboral', status: 'parcial', note: 'Nueva reforma laboral pactada en 2021, sin derogación completa.' },
      { text: 'Salario mínimo al 60 % del salario medio', status: 'si', note: '1.080 € en 2023.' },
      { text: 'Ingreso mínimo vital', status: 'si', note: 'Aprobado en 2020.' },
      { text: 'Permisos iguales', status: 'si', note: '16 semanas para cada progenitor desde 2021.' },
      { text: 'Nuevo Estatuto de los Trabajadores', status: 'no', note: 'Sin acuerdo.' },
      { text: 'Derogar la «ley mordaza»', status: 'no', note: 'Pactado con Unidas Podemos; no salió adelante.' },
    ],
    news: ['2020-03-14', '2021-06-22', '2022-12-22'],
    sources: [
      'https://www.noticiasdenavarra.com/politica/2020/01/04/sanchez-plantea-derogar-reforma-laboral-2322671.amp.html',
      'https://www.elindependiente.com/?p=446662',
      'https://maldita.es/malditahemeroteca/20241003/sanchez-2015-derogar-ley-mordaza',
      'https://www.vozpopuli.com/espana/politica/sanchez-ha-incumplido-el-75-de-los-compromisos-legislativos-que-hizo-en-su-discurso-de-investidura.html',
      'https://www.elindependiente.com/politica/2019/04/22/las-diez-medidas-clave-del-programa-electoral-del-pp/amp/',
    ],
  },
  {
    id: 'XV',
    election: '2023-07-23',
    end: '2026-10-06',
    winner: 'PSOE',
    note: 'La legislatura termina con la disolución de las Cortes en octubre de 2026.',
    proposals: [
      {
        party: 'PSOE',
        leader: 'Pedro Sánchez',
        items: [
          'Plazos máximos en listas de espera: 120 días para operar y 60 para el especialista',
          'Transporte público gratuito para jóvenes',
          'Garantizar por ley el salario mínimo al 60 % del salario medio',
          'Permisos de nacimiento de 20 semanas',
          'Reducir la jornada laboral a 37,5 horas',
          'Nueva financiación autonómica',
        ],
      },
      {
        party: 'PP',
        leader: 'Alberto Núñez Feijóo',
        items: [
          'Bajar el IRPF a las rentas de menos de 40.000 euros',
          'IVA reducido temporal en carne, pescado y conservas',
          'Pacto de Estado de Vivienda con avales para menores de 35 años',
          'Derogar la Ley de Memoria Democrática',
          'Desalojar okupas en 24 horas',
          'Reformar la Ley del Indulto',
        ],
      },
    ],
    balance: [
      { text: 'Ley de amnistía', status: 'si', note: 'Compromiso de investidura; aprobada en 2024.' },
      { text: 'Salario mínimo al 60 % por ley', status: 'parcial', note: 'Subió tres veces y roza el 60 %, pero sin ley que lo garantice.' },
      { text: 'Permisos de 20 semanas', status: 'parcial', note: 'Se quedaron en 19 semanas.' },
      { text: 'Transporte gratuito para jóvenes', status: 'parcial', note: 'Solo menores de 15 años y un abono único nacional.' },
      { text: 'Jornada de 37,5 horas', status: 'no', note: 'El Congreso la rechazó en septiembre de 2025.' },
      { text: 'Nueva financiación autonómica', status: 'no', note: 'Decayó con la convocatoria electoral.' },
    ],
    news: ['2024-05-30', '2024-10-29', '2025-06-30'],
    sources: [
      'https://www.vozpopuli.com/espana/elecciones-generales-2023/consulta-programas-electorales.html',
      'https://www.vozpopuli.com/espana/politica/sanchez-ha-incumplido-el-75-de-los-compromisos-legislativos-que-hizo-en-su-discurso-de-investidura.html',
      'https://www.moncloa.com/2026/08/25/pacto-psoe-sumar-3-anos-3420158/',
      'https://www.pp.es/storage/2023/07/23.07.04._resumen_programa_electoral.pdf',
    ],
  },
];

export const STATUS = {
  si: { label: 'Cumplida', color: '#16a34a' },
  parcial: { label: 'Parcial', color: '#d4910a' },
  no: { label: 'No cumplida', color: '#dc2626' },
};
