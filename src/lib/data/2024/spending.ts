import { SOURCES } from '../sources';
import type { SpendingData } from '../types';

export const spendingData2024: SpendingData = {
  year: 2024,
  total: 725_001,
  functions: [
    {
      code: '10',
      name: 'Protección social',
      amount: 297_532,
      description:
        'Pensiones, prestaciones por desempleo, ayudas familiares y otras prestaciones sociales.',
      subfunctions: [
        {
          code: '10.1',
          name: 'Enfermedad e incapacidad',
          amount: 44_019,
          description:
            'Prestaciones por incapacidad temporal, permanente y otras prestaciones por enfermedad.',
        },
        {
          code: '10.2',
          name: 'Edad avanzada (pensiones de jubilación)',
          amount: 165_050,
          highlight: true,
          description:
            'La mayor partida del gasto público: pensiones contributivas de jubilación que cobran los mayores de 65 años (y jubilaciones anticipadas).',
        },
        {
          code: '10.3',
          name: 'Supérstites (pensiones de viudedad y orfandad)',
          amount: 35_425,
          highlight: true,
          description:
            'Pensiones que perciben cónyuges supervivientes (viudedad) e hijos (orfandad) tras el fallecimiento del titular.',
        },
        {
          code: '10.4',
          name: 'Familia e hijos',
          amount: 15_294,
          description:
            'Prestaciones familiares, ayudas por hijo a cargo y otras medidas de apoyo a las familias.',
        },
        {
          code: '10.5',
          name: 'Desempleo',
          amount: 24_077,
          description:
            'Prestaciones contributivas y asistenciales por desempleo.',
        },
        {
          code: '10.6',
          name: 'Vivienda',
          amount: 657,
          description:
            'Ayudas y prestaciones vinculadas al acceso a la vivienda dentro del ámbito de protección social.',
        },
        {
          code: '10.7',
          name: 'Exclusión social',
          amount: 10_878,
          description:
            'Programas de inclusión social, rentas mínimas y ayudas a colectivos en situación de vulnerabilidad.',
        },
        {
          code: '10.8',
          name: 'I+D relacionada con la protección social',
          amount: 5,
          description:
            'Investigación y desarrollo vinculados a políticas de protección social.',
        },
        {
          code: '10.9',
          name: 'Protección social n.c.o.p.',
          amount: 2_127,
          description:
            'Otras actuaciones de protección social no clasificadas en los grupos anteriores.',
        },
      ],
    },
    {
      code: '07',
      name: 'Salud',
      amount: 102_942,
      description: 'Sanidad pública, hospitales, atención primaria y medicamentos.',
      subfunctions: [
        {
          code: '07.1',
          name: 'Medicamentos y otros productos farmacéuticos',
          amount: 15_083,
          description:
            'Medicamentos financiados por el sistema público y otros productos terapéuticos.',
        },
        {
          code: '07.2',
          name: 'Servicios ambulatorios',
          amount: 37_253,
          description:
            'Atención primaria, consultas especializadas y otros servicios sanitarios no hospitalarios.',
        },
        {
          code: '07.3',
          name: 'Servicios hospitalarios',
          amount: 43_650,
          description:
            'Hospitales públicos, urgencias, cirugías e ingresos hospitalarios.',
        },
        {
          code: '07.4',
          name: 'Servicios de salud pública',
          amount: 1_777,
          description:
            'Vigilancia epidemiológica, prevención y programas de salud pública.',
        },
        {
          code: '07.5',
          name: 'I+D relacionada con la salud',
          amount: 4_713,
          description:
            'Investigación sanitaria y desarrollo de nuevos tratamientos.',
        },
        {
          code: '07.6',
          name: 'Salud n.c.o.p.',
          amount: 466,
          description:
            'Otras actuaciones sanitarias no clasificadas en los grupos anteriores.',
        },
      ],
    },
    {
      code: '01',
      name: 'Servicios públicos generales',
      amount: 92_551,
      description:
        'Administración general, transferencias entre administraciones e intereses de la deuda pública.',
      subfunctions: [
        {
          code: '01.1',
          name: 'Órganos ejecutivos y legislativos, asuntos financieros y exteriores',
          amount: 21_444,
          description:
            'Funcionamiento de los poderes del Estado, Hacienda, relaciones exteriores y aportación a la UE.',
        },
        {
          code: '01.3',
          name: 'Servicios generales',
          amount: 16_626,
          description:
            'Servicios de apoyo a la administración: personal, material y gastos generales.',
        },
        {
          code: '01.4',
          name: 'Investigación básica',
          amount: 8_513,
          description:
            'Financiación de investigación científica básica sin aplicación inmediata.',
        },
        {
          code: '01.7',
          name: 'Operaciones de deuda pública (intereses)',
          amount: 39_644,
          highlight: true,
          description:
            'Lo que el Estado paga en intereses por la deuda acumulada. No reduce la deuda: solo cubre el coste de financiarla.',
        },
        {
          code: '01.x',
          name: 'Otros servicios públicos generales',
          amount: 6_324,
          description:
            'Ayuda económica exterior, I+D de servicios generales, transferencias de carácter general y otros (01.2, 01.5, 01.6, 01.8).',
        },
      ],
    },
    {
      code: '04',
      name: 'Asuntos económicos',
      amount: 80_908,
      description:
        'Transporte, energía, agricultura, industria y otras políticas económicas.',
      subfunctions: [
        {
          code: '04.1',
          name: 'Asuntos económicos, comerciales y laborales en general',
          amount: 21_124,
          description:
            'Política industrial, comercio, empleo y ayudas económicas generales.',
        },
        {
          code: '04.2',
          name: 'Agricultura, silvicultura, pesca y caza',
          amount: 7_156,
          description:
            'Política agraria, PAC, pesca y apoyo al sector primario.',
        },
        {
          code: '04.3',
          name: 'Combustibles y energía',
          amount: 5_756,
          description:
            'Política energética, subvenciones a combustibles y transición energética.',
        },
        {
          code: '04.4',
          name: 'Minería, manufacturas y construcción',
          amount: 2_519,
          description:
            'Apoyo a sectores industriales, minero y de la construcción.',
        },
        {
          code: '04.5',
          name: 'Transporte',
          amount: 28_634,
          description:
            'Infraestructuras de transporte, subvenciones al transporte público y mantenimiento de carreteras y ferrocarriles.',
        },
        {
          code: '04.6',
          name: 'Comunicaciones',
          amount: 3_685,
          description:
            'Telecomunicaciones, radiodifusión y políticas de conectividad.',
        },
        {
          code: '04.7',
          name: 'Otras actividades económicas',
          amount: 4_212,
          description:
            'Actividades económicas no incluidas en los grupos anteriores.',
        },
        {
          code: '04.8',
          name: 'I+D relacionada con asuntos económicos',
          amount: 5_485,
          description:
            'Investigación aplicada a políticas económicas e industriales.',
        },
        {
          code: '04.9',
          name: 'Asuntos económicos n.c.o.p.',
          amount: 2_337,
          description:
            'Otras actuaciones económicas no clasificadas en los grupos anteriores.',
        },
      ],
    },
    {
      code: '09',
      name: 'Educación',
      amount: 65_862,
      description: 'Educación primaria, secundaria, universitaria y formación profesional.',
      subfunctions: [
        {
          code: '09.1',
          name: 'Educación preescolar y primaria',
          amount: 24_586,
          description:
            'Escuelas infantiles, educación primaria y enseñanza básica (6-12 años).',
        },
        {
          code: '09.2',
          name: 'Educación secundaria',
          amount: 25_638,
          description:
            'ESO, Bachillerato y formación profesional de grado medio.',
        },
        {
          code: '09.3',
          name: 'Educación postsecundaria no terciaria',
          amount: 26,
          description:
            'Formación postsecundaria que no alcanza el nivel universitario.',
        },
        {
          code: '09.4',
          name: 'Educación terciaria (universitaria)',
          amount: 8_796,
          description:
            'Universidades públicas, becas universitarias y enseñanza superior.',
        },
        {
          code: '09.5',
          name: 'Educación no atribuible a ningún nivel',
          amount: 1_005,
          description:
            'Gasto educativo que no se puede asignar a un nivel concreto.',
        },
        {
          code: '09.6',
          name: 'Servicios auxiliares de la educación',
          amount: 2_364,
          description:
            'Transporte escolar, comedor, material didáctico y otros servicios de apoyo.',
        },
        {
          code: '09.7',
          name: 'I+D relacionada con la educación',
          amount: 1_397,
          description:
            'Investigación educativa y desarrollo de métodos pedagógicos.',
        },
        {
          code: '09.8',
          name: 'Educación n.c.o.p.',
          amount: 2_050,
          description:
            'Otras actuaciones educativas no clasificadas en los grupos anteriores.',
        },
      ],
    },
    {
      code: '03',
      name: 'Orden público y seguridad',
      amount: 28_628,
      description: 'Policía, guardia civil, prisiones y protección civil.',
      subfunctions: [
        {
          code: '03.1',
          name: 'Servicios de policía',
          amount: 17_541,
          description:
            'Policía Nacional, Guardia Civil y cuerpos de policía autonómicos.',
        },
        {
          code: '03.2',
          name: 'Servicios de protección contra incendios',
          amount: 3_014,
          description:
            'Bomberos y servicios de extinción de incendios.',
        },
        {
          code: '03.3',
          name: 'Tribunales de justicia',
          amount: 5_416,
          description:
            'Juzgados, tribunales y administración de justicia.',
        },
        {
          code: '03.4',
          name: 'Prisiones',
          amount: 2_333,
          description:
            'Centros penitenciarios y régimen de cumplimiento de penas.',
        },
        {
          code: '03.x',
          name: 'Otros (I+D y orden público n.c.o.p.)',
          amount: 324,
          description:
            'Investigación en seguridad y otras actuaciones de orden público (03.5, 03.6).',
        },
      ],
    },
    {
      code: '08',
      name: 'Ocio, cultura y religión',
      amount: 19_193,
      description: 'Cultura, deporte, patrimonio histórico y medios de comunicación.',
      subfunctions: [
        {
          code: '08.1',
          name: 'Servicios recreativos y deportivos',
          amount: 6_770,
          description:
            'Instalaciones deportivas, promoción del deporte y actividades recreativas.',
        },
        {
          code: '08.2',
          name: 'Servicios culturales',
          amount: 7_804,
          description:
            'Museos, bibliotecas, teatros, patrimonio histórico y artístico.',
        },
        {
          code: '08.3',
          name: 'Radio, televisión y servicios editoriales',
          amount: 3_144,
          description:
            'RTVE, medios públicos y apoyo a la industria editorial.',
        },
        {
          code: '08.4',
          name: 'Servicios religiosos y otros servicios comunitarios',
          amount: 975,
          description:
            'Acuerdos con confesiones y otros servicios comunitarios.',
        },
        {
          code: '08.5',
          name: 'I+D relacionada con el esparcimiento, la cultura y la religión',
          amount: 175,
          description:
            'Investigación en cultura, deporte y ocio.',
        },
        {
          code: '08.6',
          name: 'Ocio, cultura y religión n.c.o.p.',
          amount: 325,
          description:
            'Otras actuaciones culturales y de ocio no clasificadas.',
        },
      ],
    },
    {
      code: '05',
      name: 'Protección del medio ambiente',
      amount: 15_539,
      description: 'Políticas ambientales, residuos y protección de la naturaleza.',
      subfunctions: [
        {
          code: '05.1',
          name: 'Gestión de los residuos',
          amount: 8_852,
          description:
            'Recogida, tratamiento y eliminación de residuos urbanos e industriales.',
        },
        {
          code: '05.2',
          name: 'Gestión de las aguas residuales',
          amount: 2_209,
          description:
            'Depuración de aguas residuales y saneamiento.',
        },
        {
          code: '05.3',
          name: 'Reducción de la contaminación',
          amount: 585,
          description:
            'Control y reducción de la contaminación atmosférica y acústica.',
        },
        {
          code: '05.4',
          name: 'Protección de la biodiversidad y del paisaje',
          amount: 2_431,
          description:
            'Espacios naturales protegidos, parques nacionales y conservación de especies.',
        },
        {
          code: '05.5',
          name: 'I+D en protección ambiental',
          amount: 597,
          description:
            'Investigación en tecnologías y políticas ambientales.',
        },
        {
          code: '05.6',
          name: 'Protección ambiental n.c.o.p.',
          amount: 865,
          description:
            'Otras actuaciones de protección del medio ambiente.',
        },
      ],
    },
    {
      code: '02',
      name: 'Defensa',
      amount: 14_233,
      description: 'Fuerzas armadas y defensa nacional.',
      subfunctions: [
        {
          code: '02.1',
          name: 'Defensa militar',
          amount: 11_317,
          description:
            'Ejército de Tierra, Armada, Ejército del Aire y operaciones militares.',
        },
        {
          code: '02.x',
          name: 'Defensa civil y otros',
          amount: 2_916,
          description:
            'Defensa civil, investigación militar y otras actuaciones de defensa (02.2–02.5).',
        },
      ],
    },
    {
      code: '06',
      name: 'Vivienda y servicios comunitarios',
      amount: 7_613,
      description: 'Vivienda pública, urbanismo y servicios comunitarios.',
      subfunctions: [
        {
          code: '06.1',
          name: 'Urbanismo',
          amount: 2_756,
          description:
            'Planificación urbana, ordenación del territorio y vivienda pública.',
        },
        {
          code: '06.2',
          name: 'Desarrollo comunitario',
          amount: 624,
          description:
            'Programas de desarrollo local y servicios comunitarios.',
        },
        {
          code: '06.3',
          name: 'Abastecimiento de agua',
          amount: 2_055,
          description:
            'Redes de abastecimiento de agua potable.',
        },
        {
          code: '06.4',
          name: 'Alumbrado público',
          amount: 1_895,
          description:
            'Iluminación de vías públicas y espacios urbanos.',
        },
        {
          code: '06.x',
          name: 'Otros (I+D y servicios comunitarios n.c.o.p.)',
          amount: 283,
          description:
            'Investigación en vivienda y otros servicios comunitarios (06.5, 06.6).',
        },
      ],
    },
  ],
  meta: {
    sources: SOURCES.filter((s) => s.id === 'igae-cofog-2024'),
    notes:
      'Divisiones y grupos COFOG (segundo nivel) del conjunto de AAPP consolidadas 2024 (IGAE). Las cifras integran Estado, CCAA, entidades locales y Seguridad Social, netas de transferencias entre administraciones.',
  },
};
