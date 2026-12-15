// Contenido inicial del sitio. Solo se usa mientras la base de datos no tenga una versión guardada
// desde el panel, y como respaldo si la web no puede leerla. Lo que se edita en el panel manda sobre esto.
import type { SiteContent } from './content';

export const DEFAULT_CONTENT: SiteContent = {
  "version": 0,
  "updatedAt": 0,
  "lapso": {
    "id": "2026-2",
    "end": null,
    "tspHours": 24
  },
  "site": {
    "title": "Cronograma de entregas",
    "tagline": "Hecho por estudiantes, para estudiantes del Centro Local Táchira",
    "attention": "viernes 1 a 5 p. m. y sábados 8 a. m. a 12 m.",
    "disclaimer": "No pertenece a la Universidad Nacional Abierta ni al Centro Local Táchira. Confirma fechas e instrucciones con tu asesor.",
    "sedeName": "Jefatura de Unidad Académica, Centro Local Táchira",
    "sedeEmail": "sacademicacltachira@gmail.com",
    "showPast": true,
    "footer": "Iremos sumando más carreras."
  },
  "colors": {
    "107": "teal",
    "115": "emerald",
    "116": "blue",
    "117": "orange",
    "177": "purple",
    "200": "rose"
  },
  "careers": [
    {
      "id": "280",
      "name": "Ingeniería Industrial",
      "short": "Ing. Industrial",
      "icon": "wrench",
      "totalUC": 184,
      "maxUC": 24,
      "activeSemester": "I",
      "semesters": [
        {
          "id": "I",
          "label": "Semestre I",
          "subjects": [
            {
              "code": "107",
              "name": "Lógica",
              "uc": 3,
              "advisor": "moncada",
              "plan": "1YXWPekzqCuBDjOE4E7CY5JLLjSdTPtWX"
            },
            {
              "code": "115",
              "name": "Lengua y Comunicación",
              "uc": 3,
              "advisor": "jaimes",
              "plan": "1tmjpwUvL_Khah3dHp54qWFrQFBiY02bv"
            },
            {
              "code": "116",
              "name": "Introducción a la Informática",
              "uc": 3,
              "advisor": "colmenares",
              "plan": "1jeMq-ICmp2sOE2sn8epLTyhCPEPHPvgr",
              "note": "Sigue el blog del asesor: ahí están los objetivos y su metodología. Los trabajos se hacen en herramientas en línea, como Google Docs, y se entregan con el enlace compartido.",
              "byLink": true
            },
            {
              "code": "177",
              "name": "Matemática I",
              "uc": 5,
              "advisor": "gmoreno",
              "plan": "1DOgd8FVJIBEm8u-fVcHp4lMwXYR4q913"
            },
            {
              "code": "200",
              "name": "Introducción a la Ingeniería Industrial",
              "uc": 3,
              "advisor": "roa",
              "central": "dcontreras",
              "plan": "1bwiY-LhxmqZlkz_Ci65MKeML2tD9BoJq"
            }
          ]
        },
        {
          "id": "II",
          "label": "Semestre II",
          "subjects": [
            {
              "code": "119",
              "name": "Temas de Ética",
              "uc": 2,
              "advisor": "nunez",
              "plan": "1ysTGd8Oi6MwS6PG7Rkf8jrxqNNOCvSkY"
            },
            {
              "code": "121",
              "name": "Problemática del Desarrollo Venezolano",
              "uc": 2,
              "advisor": "jaimes",
              "plan": "1oDirJniqijxsJPXXS_bkzaxYxhlayPyP"
            },
            {
              "code": "179",
              "name": "Matemática II",
              "uc": 5,
              "advisor": "gmoreno",
              "prereq": "177",
              "plan": "1PbvavQre2mUu8wKp_HFwjTm2AFOaPJaA"
            },
            {
              "code": "208",
              "name": "Dibujo Industrial",
              "uc": 3,
              "advisor": "mora",
              "central": "farias",
              "plan": "1CZcBoB-78R84LOYQCTqa2rt2gEarsgho"
            },
            {
              "code": "323",
              "name": "Computación I",
              "uc": 4,
              "advisor": "ruiz",
              "prereq": "116 y 177",
              "plan": "1NnKGbZwyzgBFz0DuQsnS8bwMaiVgKwwR"
            }
          ]
        },
        {
          "id": "III",
          "label": "Semestre III",
          "subjects": [
            {
              "code": "117",
              "name": "Ambiente y Desarrollo Sostenible en Venezuela",
              "uc": 3,
              "advisor": "nunez",
              "plan": "1MJ3qNPGJNwIt-DH5OzN1JPLoeNGf6HYF"
            },
            {
              "code": "209",
              "name": "Química",
              "uc": 5,
              "advisor": "mora",
              "central": "mejias",
              "plan": "1YQlf6FG4u4LSw9ht3USqpmvC03B-F69A"
            },
            {
              "code": "300",
              "name": "Física General I",
              "uc": 4,
              "advisor": "moncada",
              "prereq": "179",
              "plan": "1iEzDeFQ0Qp_yIk4qiOCgri2kl8gFJmuu"
            },
            {
              "code": "641",
              "name": "Teoría Económica I",
              "uc": 4,
              "advisor": "mmoreno",
              "plan": "1DWeJecQ0VUUXxg1ixPteyTK8RjYAmBCE"
            },
            {
              "code": "733",
              "name": "Matemática III",
              "uc": 5,
              "advisor": "gmoreno",
              "prereq": "179",
              "plan": "1CW-YWqOYK11pgnY1zDYsHOH4Y5onOt8F"
            }
          ]
        },
        {
          "id": "IV",
          "label": "Semestre IV",
          "subjects": [
            {
              "code": "201",
              "name": "Seguridad e Higiene Industrial",
              "uc": 3,
              "advisor": "mora",
              "central": "useche",
              "plan": "1nTdUO0wsu88KNXyXa0U-txihXFX0cLfL"
            },
            {
              "code": "231",
              "name": "Ingeniería de Materiales",
              "uc": 4,
              "advisor": "roa",
              "prereq": "209 y 300",
              "central": "jrodriguez",
              "plan": "1fTnzVg6FaxoyaGbdMQGUBJbg50yt937d"
            },
            {
              "code": "326",
              "name": "Física General II",
              "uc": 4,
              "advisor": "moncada",
              "prereq": "300",
              "plan": "1C2SYNzv-ISoHTa7v8cGQyEMBaRndIUuF"
            },
            {
              "code": "735",
              "name": "Matemática IV",
              "uc": 5,
              "advisor": "gmoreno",
              "prereq": "733",
              "plan": "1B5751GjP3MAG6WT171HoQTC9BhuSICg1"
            },
            {
              "code": "737",
              "name": "Introducción a la Probabilidad",
              "uc": 4,
              "advisor": "gmoreno",
              "prereq": "733",
              "plan": "1A-GgbM1nDNoAfUyNz53P6ildFPJLFB1M"
            }
          ]
        },
        {
          "id": "V",
          "label": "Semestre V",
          "subjects": [
            {
              "code": "222",
              "name": "Economía para Ingenieros",
              "uc": 4,
              "advisor": "mora",
              "prereq": "641",
              "central": "arodriguez",
              "plan": "1eS1IlYuPx7R1D0o7X4Jsen0WCPDTxV9X"
            },
            {
              "code": "232",
              "name": "Mecánica Racional",
              "uc": 4,
              "advisor": "mora",
              "prereq": "326",
              "central": "farias",
              "plan": "13JFylsgjzKhmLm8sA-kgF3JogmpmNL1C"
            },
            {
              "code": "315",
              "name": "Investigación de Operaciones I",
              "uc": 4,
              "advisor": "ruiz",
              "plan": "1P6II5Jx5nslVwWrQPoDsuM58k7W3lWG_"
            },
            {
              "code": "738",
              "name": "Inferencia Estadística",
              "uc": 5,
              "advisor": "gmoreno",
              "prereq": "737 y 735",
              "plan": "1Rfv4YDOsQCjQm-3OK88-yPGdtcdAS_18"
            },
            {
              "code": "739",
              "name": "Matemática V",
              "uc": 5,
              "advisor": "gmoreno",
              "prereq": "735",
              "plan": "1HoVl-uHnkCMyHMobNuh3gP1eXy09wgzv"
            }
          ]
        },
        {
          "id": "VI",
          "label": "Semestre VI",
          "subjects": [
            {
              "code": "205",
              "name": "Control de Calidad",
              "uc": 4,
              "advisor": "mora",
              "prereq": "738",
              "central": "mejias",
              "plan": "1VfPfXAFI8cmw_amuzvpbrcleQ737Xh2I"
            },
            {
              "code": "206",
              "name": "Ingeniería de Métodos",
              "uc": 4,
              "advisor": "roa",
              "prereq": "315 y 738",
              "central": "dcontreras",
              "plan": "1bxgdyJApJn2LCC9e4m6FHOXxgGbottxH"
            },
            {
              "code": "233",
              "name": "Electrotecnia",
              "uc": 4,
              "advisor": "mora",
              "prereq": "326 y 739",
              "central": "duarte",
              "plan": "1lZU__4z7e5q83ouRATdI3NwkJxVwZC5j"
            },
            {
              "code": "234",
              "name": "Termofluidos",
              "uc": 4,
              "advisor": "roa",
              "prereq": "232",
              "central": "jcontreras",
              "plan": "1He8YadgA0RLsx3DwSZwqVaYe4vSa8d0Z"
            },
            {
              "code": "655",
              "name": "Costo Industrial",
              "uc": 4,
              "advisor": "mora",
              "prereq": "222",
              "plan": "1_Md6kCSH4CC7eGNp0AFMAd-IHFiYCnCL"
            }
          ]
        },
        {
          "id": "VII",
          "label": "Semestre VII",
          "subjects": [
            {
              "code": "202",
              "name": "Procesos de Manufactura",
              "uc": 4,
              "advisor": "mora",
              "prereq": "231",
              "central": "arodriguez",
              "plan": "1ZK63t7l9_J86qDHE3CksSsAjVcUqbOM0"
            },
            {
              "code": "203",
              "name": "Control de Producción",
              "uc": 4,
              "advisor": "mora",
              "prereq": "206",
              "central": "chacon",
              "plan": "1dfCtc-ScH5BJ_YU9P2kBvK2CjjXJBrku"
            },
            {
              "code": "225",
              "name": "Evaluación de Proyectos",
              "uc": 3,
              "advisor": "mora",
              "prereq": "222",
              "central": "chacon",
              "plan": "19AZCdTJVU_s8BnoTqiDab4DIyqaX-57U"
            },
            {
              "code": "235",
              "name": "Gerencia Organizacional",
              "uc": 4,
              "advisor": "roa",
              "prereq": "655",
              "central": "arodriguez",
              "plan": "1Le03jzJNMoOPuK2f5WPJVsiRzQlSJTQM"
            },
            {
              "code": "236",
              "name": "Logística Industrial",
              "uc": 3,
              "advisor": "mora",
              "prereq": "206",
              "central": "chacon",
              "plan": "1F_NLnsWWYJl6beW-lGltI87g3VGnfmeg"
            }
          ]
        },
        {
          "id": "VIII",
          "label": "Semestre VIII",
          "subjects": [
            {
              "code": "118",
              "name": "Metodología de la Investigación",
              "uc": 3,
              "advisor": "mora",
              "plan": "1JEp5Wtp-vURT6tY7d05m2Cg9N93JAXhA"
            },
            {
              "code": "204",
              "name": "Manejo de Materiales",
              "uc": 4,
              "advisor": "roa",
              "prereq": "236",
              "central": "urbina",
              "plan": "1RgMckMJPHATqaXoHV8H8M_eBJCkUv0Uq"
            },
            {
              "code": "207",
              "name": "Mantenimiento Industrial",
              "uc": 4,
              "advisor": "mora",
              "prereq": "202",
              "central": "jcontreras",
              "plan": "10b_ADw2187LnMcjt2B0FmoPjgaiTpT7W"
            },
            {
              "code": "216",
              "name": "Ingeniería de Planta",
              "uc": 4,
              "advisor": "mora",
              "prereq": "225 y 236",
              "central": "leon",
              "plan": "1sySPFILbH-tPQZVjZWYaSesrqp79396U"
            },
            {
              "code": "223",
              "name": "Gerencia Industrial",
              "uc": 4,
              "advisor": "roa",
              "prereq": "235",
              "central": "urbina",
              "plan": "1W0ZkaJ195MJcRe7FtunqIiKyMqERxEWD"
            }
          ]
        },
        {
          "id": "IX",
          "label": "Semestre IX",
          "subjects": [
            {
              "code": "237",
              "name": "Práctica Profesional I",
              "uc": 4,
              "advisor": "mora",
              "prereq": "141 UC y 118",
              "plan": "1vEPqa4IBBMAMFb4z0g4P40VHdyBaF2BL"
            }
          ]
        },
        {
          "id": "X",
          "label": "Semestre X",
          "subjects": [
            {
              "code": "238",
              "name": "Práctica Profesional II",
              "uc": 8,
              "advisor": "roa",
              "prereq": "237",
              "plan": "1CCLugjR-rdflKk4trE4ftXIMTkUtosHQ"
            }
          ]
        },
        {
          "id": "ELE",
          "label": "Electivas",
          "subjects": [
            {
              "code": "228",
              "name": "Instrumentación y Control",
              "uc": 3,
              "advisor": "mora",
              "prereq": "96 UC",
              "central": "duarte",
              "plan": "1yLKAp5zn5VRWrrnnnWiVkuuaLYjjPd8q"
            },
            {
              "code": "240",
              "name": "Procesos Químicos",
              "uc": 3,
              "advisor": "roa",
              "prereq": "96 UC",
              "central": "jrodriguez",
              "plan": "1H8wYEvu97OwqyxkaSpeHi_pghtthZ2yB"
            },
            {
              "code": "241",
              "name": "Gestión de Calidad",
              "uc": 3,
              "advisor": "roa",
              "prereq": "96 UC",
              "central": "jrodriguez",
              "plan": "1l009sGrVT7h8yqD8zRIGZpzluP0an1es"
            },
            {
              "code": "305",
              "name": "Teoría de Decisiones",
              "uc": 3,
              "advisor": "roa",
              "prereq": "96 UC",
              "plan": "1ci9b3B1Z_Oi5ypavwZ5LdTqU2ueUy3Qq"
            },
            {
              "code": "337",
              "name": "Simulación de Sistemas",
              "uc": 4,
              "advisor": "ruiz",
              "prereq": "96 UC",
              "plan": "1fdiQezpgJTplcui0TV4qiUmVPAFNmSuw"
            },
            {
              "code": "348",
              "name": "Investigación de Operaciones II",
              "uc": 4,
              "advisor": "ruiz",
              "prereq": "96 UC",
              "plan": "12mwkogjqUWobH2dbVk6I3OBHdL3_qhLG"
            }
          ],
          "note": "Mínimo 9 UC. Se escogen en los semestres VI, VII y VIII."
        },
        {
          "id": "EXT",
          "label": "Extensión y egreso",
          "subjects": [
            {
              "code": "810",
              "name": "Redacción de Informes Técnicos",
              "uc": 3,
              "advisor": "villanueva",
              "prereq": "40 UC",
              "plan": "17eJx-rlvg_TgcDXZjbGwPXEuEuFZYg8S"
            },
            {
              "code": "811",
              "name": "Fundamentos Básicos en la Elaboración de Proyectos",
              "uc": 2,
              "advisor": "mora",
              "prereq": "40 UC",
              "plan": "1cmdtC_Hz95xp9YVnQAnyCYxwyz6L3rZI"
            },
            {
              "code": "813",
              "name": "Liderazgo",
              "uc": 3,
              "advisor": "roa",
              "prereq": "40 UC",
              "plan": "1tqXUxvrJ6sKWzQ3gAgafnpWQwYTp-t0t"
            },
            {
              "code": "814",
              "name": "Seminario de Acción Social",
              "uc": 3,
              "advisor": "villanueva",
              "prereq": "40 UC",
              "plan": "1Dgz2FuOXrPVxwwOOcqk6_Ojdh86xmoke"
            },
            {
              "code": "816",
              "name": "Formación de Microempresarios",
              "uc": 3,
              "advisor": "maldonado",
              "prereq": "40 UC",
              "plan": "1VL67ILI9w9n41NHOc-LlHrrv1SNc5dgK"
            },
            {
              "code": "011",
              "name": "Servicio Comunitario",
              "uc": 0,
              "advisor": "villanueva",
              "prereq": "811, 814 u 816, y 129 UC"
            },
            {
              "code": "108",
              "name": "Inglés",
              "uc": 3,
              "advisor": "villanueva",
              "plan": "1FjNiyY8IEZOReJ5nORx_5-OwHQNcDKGt"
            }
          ],
          "note": "Para egresar debes aprobar Inglés (108) y cumplir el Servicio Comunitario (011). Extensión e Inglés no cuentan para el máximo de créditos por lapso."
        }
      ],
      "plansFolder": "https://drive.google.com/drive/folders/1_AoiymGgijthOjKPaGdaV2udggPKGhvS"
    },
    {
      "id": "281",
      "name": "TSU Higiene y Seguridad Industrial",
      "short": "TSU HSI",
      "icon": "hardhat",
      "totalUC": 107,
      "maxUC": 22,
      "activeSemester": "I",
      "semesters": [
        {
          "id": "I",
          "label": "Semestre I",
          "subjects": [
            {
              "code": "115",
              "name": "Lengua y Comunicación",
              "uc": 3,
              "advisor": "jaimes",
              "plan": "1rj4t95dOXUtvWVJcL6MCZ0U2UsQ1LWgw"
            },
            {
              "code": "116",
              "name": "Introducción a la Informática",
              "uc": 3,
              "advisor": "colmenares",
              "plan": "1V-6bSlWKMSO6C9j6sYkbbHtVLMPc5czt",
              "note": "Sigue el blog del asesor: ahí están los objetivos y su metodología. Los trabajos se hacen en herramientas en línea, como Google Docs, y se entregan con el enlace compartido.",
              "byLink": true
            },
            {
              "code": "117",
              "name": "Ambiente y Desarrollo Sostenible en Venezuela",
              "uc": 3,
              "advisor": "nunez",
              "plan": "1nY6MY8-UpsuocaLT0QZ0k0XEV5j48G1g"
            },
            {
              "code": "177",
              "name": "Matemática I",
              "uc": 5,
              "advisor": "gmoreno",
              "plan": "12S3kZJn2gk6cE29pNAzwvHSlpmwpkbmD"
            },
            {
              "code": "200",
              "name": "Introducción a la Ingeniería Industrial",
              "uc": 3,
              "advisor": "roa",
              "plan": "11brVy0-LUOW1N1r0BBgt02cwRQS9x49i"
            }
          ]
        },
        {
          "id": "II",
          "label": "Semestre II",
          "subjects": [
            {
              "code": "119",
              "name": "Temas de Ética",
              "uc": 2,
              "advisor": "nunez",
              "plan": "1oQfuZGGFcSzPnSBAKGgsiVmhb_YJj_r5"
            },
            {
              "code": "179",
              "name": "Matemática II",
              "uc": 5,
              "advisor": "gmoreno",
              "prereq": "177",
              "plan": "16riJJ2dV_k41d3POsp22bgwJzmlePmD5"
            },
            {
              "code": "201",
              "name": "Seguridad e Higiene Industrial",
              "uc": 3,
              "advisor": "mora",
              "plan": "1qJXyxtHImATNFqyCljKWiHlwAflWdH4Y"
            },
            {
              "code": "208",
              "name": "Dibujo Industrial",
              "uc": 3,
              "advisor": "mora",
              "plan": "1RobMH6LN3ER9FytcLqapd7Gb13Zjyz0S"
            },
            {
              "code": "259",
              "name": "Legislación Laboral",
              "uc": 3,
              "advisor": "mora",
              "plan": "1zGNpREGmtVyMlgJyAremhgPZr8yWxVRG"
            }
          ]
        },
        {
          "id": "III",
          "label": "Semestre III",
          "subjects": [
            {
              "code": "209",
              "name": "Química",
              "uc": 5,
              "advisor": "mora",
              "plan": "17O5aJxg1EpTOjbOa3igQqMVznO4SjcxG"
            },
            {
              "code": "251",
              "name": "Psicología del Trabajo",
              "uc": 4,
              "advisor": "roa",
              "plan": "1FB2YDb38aedn7p8FRvCtQtmGjJOEHoJ2"
            },
            {
              "code": "252",
              "name": "Prevención de Riesgo I",
              "uc": 4,
              "advisor": "mora",
              "prereq": "201",
              "plan": "1CApmzXz_bblFjjYnG1X8kSycegEO_xSQ"
            },
            {
              "code": "300",
              "name": "Física General I",
              "uc": 4,
              "advisor": "moncada",
              "prereq": "179",
              "plan": "1ueNEaLsvfer0mRPmBjo-paj2q9l9xTYV"
            },
            {
              "code": "733",
              "name": "Matemática III",
              "uc": 5,
              "advisor": "gmoreno",
              "prereq": "179",
              "plan": "10f8kCWOSVuq-_8b78KnVHdtEboW9cUCY"
            }
          ]
        },
        {
          "id": "IV",
          "label": "Semestre IV",
          "subjects": [
            {
              "code": "202",
              "name": "Procesos de Manufacturas",
              "uc": 4,
              "advisor": "mora",
              "plan": "1nMiY7OGSDw_dTli9XAzxk5g_hN8SfWMp"
            },
            {
              "code": "231",
              "name": "Ingeniería de Materiales",
              "uc": 4,
              "advisor": "roa",
              "prereq": "300 y 209",
              "plan": "1jwX-AxW_sE_K1Zq--huse6YW4R-Vft7c"
            },
            {
              "code": "255",
              "name": "Prevención de Riesgo II",
              "uc": 4,
              "advisor": "roa",
              "prereq": "252",
              "plan": "1-elyBrVGOfooIPeW35XxfUdaXTpphtrb"
            },
            {
              "code": "326",
              "name": "Física General II",
              "uc": 4,
              "advisor": "moncada",
              "prereq": "300",
              "plan": "1DqJ42AXix3OIKn_RXnSAEckyaK44JyyN"
            },
            {
              "code": "737",
              "name": "Introducción a la Probabilidad",
              "uc": 4,
              "advisor": "gmoreno",
              "prereq": "733",
              "plan": "1YKf0all-X1dsrPFd3k1AZ1EsLYt3j5zj"
            }
          ]
        },
        {
          "id": "V",
          "label": "Semestre V",
          "subjects": [
            {
              "code": "207",
              "name": "Mantenimiento Industrial",
              "uc": 4,
              "advisor": "mora",
              "prereq": "202",
              "plan": "1UBdcqxHj2GkcHsZxOKwDT3H4SorfSALn"
            },
            {
              "code": "258",
              "name": "Ergonomía",
              "uc": 4,
              "advisor": "mora",
              "prereq": "255",
              "plan": "1y-Ik_082r3KGBA1oOv6jZlX2RDI7wH1y"
            },
            {
              "code": "315",
              "name": "Investigación de Operaciones I",
              "uc": 4,
              "advisor": "ruiz",
              "plan": "1tKQxFW3wkQfwnuzfBDMVhlQKZQe5uTjo"
            },
            {
              "code": "349",
              "name": "Organización y Métodos",
              "uc": 4,
              "advisor": "ruiz",
              "plan": "1-5pnSJIQ2j9HGqs1iqegklTTPw6RtyZu"
            },
            {
              "code": "738",
              "name": "Inferencia Estadística",
              "uc": 5,
              "advisor": "gmoreno",
              "prereq": "737",
              "plan": "16XDJXLJbvtBhzhLU7w89m3aSOiSmQOmz"
            }
          ]
        },
        {
          "id": "VI",
          "label": "Semestre VI",
          "subjects": [
            {
              "code": "257",
              "name": "Pasantía",
              "uc": 6,
              "advisor": "roa",
              "prereq": "96 UC",
              "plan": "1xa4UghOykZZ2vZ4K10GBxBIPe-MZCzwc"
            }
          ]
        },
        {
          "id": "EXT",
          "label": "Extensión y egreso",
          "subjects": [
            {
              "code": "811",
              "name": "Fundamentos Básicos en la Elaboración de Proyectos",
              "uc": 2,
              "advisor": "mora",
              "prereq": "40 UC",
              "plan": "1YVR7HNLi7Xd8OVedoCo0VbAql2lKYTKf"
            },
            {
              "code": "814",
              "name": "Seminario de Acción Social",
              "uc": 3,
              "advisor": "villanueva",
              "prereq": "40 UC",
              "plan": "1iiaC6c1P9NaGrBv1UbZw8e-6dfrJF5qW"
            },
            {
              "code": "816",
              "name": "Formación de Microempresarios",
              "uc": 3,
              "advisor": "maldonado",
              "prereq": "40 UC",
              "plan": "1jdN7DwjqIrPqCpo-rNhjUMI5C5suHKrN"
            },
            {
              "code": "011",
              "name": "Servicio Comunitario",
              "uc": 0,
              "advisor": "villanueva",
              "prereq": "811, 814 u 816, y 75 UC"
            },
            {
              "code": "108",
              "name": "Inglés",
              "uc": 3,
              "advisor": "villanueva",
              "plan": "1HTlF-W4AK5srf-bMZJf96tX8TX5oDrpx"
            }
          ],
          "note": "Para egresar debes aprobar Inglés (108) y cumplir el Servicio Comunitario (011). Extensión e Inglés no cuentan para el máximo de créditos por lapso."
        }
      ],
      "plansFolder": "https://drive.google.com/drive/folders/1dNFgvQTl1P0PCfxBDJF9wGpqIdAOr21K"
    }
  ],
  "advisors": [
    {
      "id": "colmenares",
      "name": "Ing. Danny Colmenares",
      "email": "dcolmenaresuna@gmail.com",
      "link": "https://sites.google.com/view/introduccionalainformatica116/"
    },
    {
      "id": "jaimes",
      "name": "Prof. Samuel Jaimes",
      "email": "profesorsamjaimesparra@gmail.com"
    },
    {
      "id": "nunez",
      "name": "Prof. Rose Mary Núñez",
      "email": "rosemarynunez@gmail.com"
    },
    {
      "id": "gmoreno",
      "name": "Prof. Guido Moreno",
      "email": "aleguidox@gmail.com"
    },
    {
      "id": "roa",
      "name": "Prof. Eduardo Roa",
      "email": "eduardoroa1976@gmail.com"
    },
    {
      "id": "moncada",
      "name": "Prof. Keila Moncada",
      "email": "kmoncadaunatachira@gmail.com"
    },
    {
      "id": "ruiz",
      "name": "Prof. María Ruiz",
      "email": "mariaruizunatachira@gmail.com"
    },
    {
      "id": "mora",
      "name": "Prof. Elisa Mora"
    },
    {
      "id": "mmoreno",
      "name": "Prof. Marcos Moreno"
    },
    {
      "id": "villanueva",
      "name": "Prof. Wendy Villanueva"
    },
    {
      "id": "maldonado",
      "name": "Prof. Darwin Maldonado"
    }
  ],
  "central": [
    {
      "id": "urbina",
      "name": "Martha Urbina",
      "email": "marthaurbina05@gmail.com"
    },
    {
      "id": "chacon",
      "name": "José Leonardo Chacón",
      "email": "jlchaconuna@gmail.com"
    },
    {
      "id": "farias",
      "name": "Richard Farías",
      "email": "richardjf2009@gmail.com"
    },
    {
      "id": "duarte",
      "name": "Alfredo Duarte",
      "email": "alfredotduarteo@gmail.com"
    },
    {
      "id": "jrodriguez",
      "name": "José Ramón Rodríguez",
      "email": "jrrp290470@gmail.com"
    },
    {
      "id": "arodriguez",
      "name": "Ángel Rodríguez",
      "email": "ajrodriguez.una@gmail.com"
    },
    {
      "id": "dcontreras",
      "name": "Diomaris Contreras",
      "email": "dcontrerasuna@gmail.com"
    },
    {
      "id": "mejias",
      "name": "Gelin Mejías",
      "email": "gelinsteel07@gmail.com"
    },
    {
      "id": "leon",
      "name": "Reynaldo León",
      "email": "reynaldoleon2310@gmail.com"
    },
    {
      "id": "jcontreras",
      "name": "Jesús Contreras",
      "email": "jesusverdi2013@gmail.com"
    },
    {
      "id": "useche",
      "name": "Julio César Useche",
      "email": "ing.useche86@gmail.com"
    }
  ],
  "evaluations": [
    {
      "id": 1,
      "code": "116",
      "kind": "OBJ",
      "evalType": "Obj I.1",
      "description": "Fundamentos de la ergonomía y postura",
      "date": "2026-07-25",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 2,
      "code": "116",
      "kind": "OBJ",
      "evalType": "Obj I.2",
      "description": "Términos de informática y computación (tabla y diapositivas)",
      "date": "2026-09-19",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 3,
      "code": "115",
      "kind": "TP",
      "evalType": "TP1",
      "description": "Objetivos I.1 a I.4 (infografía, cuadros y análisis)",
      "date": "2026-10-03",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 4,
      "code": "116",
      "kind": "OBJ",
      "evalType": "Obj I.3",
      "description": "Uso de hoja de cálculo en línea y documento explicativo",
      "date": "2026-10-03",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 5,
      "code": "177",
      "kind": "TSP",
      "evalType": "TSP1",
      "description": "Operadores, funciones y límites",
      "date": "2026-10-10",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 6,
      "code": "116",
      "kind": "OBJ",
      "evalType": "Obj II.1",
      "description": "Fuentes confiables de información en Internet y mapa mental",
      "date": "2026-10-17",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 7,
      "code": "117",
      "kind": "TP",
      "evalType": "TP1",
      "description": "Ambiente y desarrollo sostenible en Venezuela",
      "date": "2026-10-17",
      "careers": [
        "281"
      ]
    },
    {
      "id": 8,
      "code": "200",
      "kind": "TSP",
      "evalType": "TSP",
      "description": "Trabajo Sustitutivo de Prueba de la asignatura",
      "date": "2026-10-17",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 9,
      "code": "116",
      "kind": "OBJ",
      "evalType": "Obj II.2",
      "description": "Redes sociales y plataformas educativas (infografía digital)",
      "date": "2026-10-31",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 10,
      "code": "115",
      "kind": "TP",
      "evalType": "TP2",
      "description": "Comprensión lectora y redacción académica",
      "date": "2026-11-07",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 11,
      "code": "116",
      "kind": "OBJ",
      "evalType": "Obj II.3",
      "description": "Edublog colaborativo (Google Sites con los 6 objetivos)",
      "date": "2026-11-14",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 12,
      "code": "177",
      "kind": "TSP",
      "evalType": "TSP2",
      "description": "Derivadas e integrales aplicadas",
      "date": "2026-11-14",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 13,
      "code": "200",
      "kind": "TP",
      "evalType": "TP",
      "description": "Fabricación de juguete didáctico y rústico",
      "date": "2026-11-21",
      "careers": [
        "281",
        "280"
      ]
    },
    {
      "id": 14,
      "code": "117",
      "kind": "TP",
      "evalType": "TP2",
      "description": "Ecosistemas y desarrollo sustentable regional",
      "date": "2026-11-21",
      "careers": [
        "281"
      ]
    }
  ],
  "featured": [
    {
      "title": "Blog Informática 116",
      "detail": "Sitio del asesor Ing. Danny Colmenares",
      "url": "https://sites.google.com/view/introduccionalainformatica116/",
      "icon": "laptop"
    },
    {
      "title": "Blog de Matemática y Repositorio UNA",
      "detail": "matematicaunatachira.blogspot.com",
      "url": "https://matematicaunatachira.blogspot.com/",
      "icon": "book"
    }
  ],
  "linkGroups": [
    {
      "id": "oficiales",
      "title": "Enlaces oficiales",
      "kind": "doc",
      "items": [
        {
          "title": "Página principal de la UNA",
          "url": "https://unasec.una.edu.ve/",
          "host": "unasec.una.edu.ve"
        },
        {
          "title": "Pensum y plan de estudio",
          "url": "https://unidadacademicacla.blogspot.com/p/oferta-academica.html",
          "host": "Unidad Académica"
        },
        {
          "title": "Calendario de evaluaciones 2026-2 (reprogramación)",
          "url": "https://drive.google.com/file/d/1Ucuari8-J54Jogja38esa15wKTki61Sq/view",
          "host": "UNA, Resolución C.D. 0794 del 15/07/2026"
        },
        {
          "title": "Planes de curso",
          "url": "https://subprogramadisenoacademicouna826543778.wordpress.com/acerca-de/",
          "host": "Diseño Académico UNA (SDA)"
        },
        {
          "title": "Trabajos prácticos (TP)",
          "url": "https://subprogramadisenoacademicouna826543778.wordpress.com/trabajos-practicos/",
          "host": "Diseño Académico UNA (SDA)"
        },
        {
          "title": "Trabajos sustitutivos de prueba (TSP)",
          "url": "https://subprogramadisenoacademicouna826543778.wordpress.com/trabajos-sustitutivos-de-pruebas/",
          "host": "Diseño Académico UNA (SDA)"
        },
        {
          "title": "Claves y modelos de respuesta (MR)",
          "url": "https://subprogramadisenoacademicouna826543778.wordpress.com/contacto/",
          "host": "Diseño Académico UNA (SDA)"
        },
        {
          "title": "Material instruccional (libros y guías)",
          "url": "https://materialinstruccionalunagratis.wordpress.com/about/",
          "host": "materialinstruccionalunagratis.wordpress.com"
        },
        {
          "title": "Consultar alumnos validados",
          "url": "https://sites.google.com/view/registrounatachira/listado-de-validados",
          "host": "Registro UNA Táchira"
        },
        {
          "title": "Pruebas de otros semestres",
          "url": "https://de1estudianteaotro.blogspot.com/2021/05/blog-post.html",
          "host": "Blog de estudiantes"
        }
      ],
      "intro": "Material para revisar por orden y por código."
    },
    {
      "id": "whatsapp",
      "title": "Canales de WhatsApp",
      "kind": "whatsapp",
      "items": [
        {
          "title": "Canal oficial de la UNA",
          "url": "https://whatsapp.com/channel/0029Vb8aM1i8vd1HzhqrnB1a",
          "host": "Canal de WhatsApp"
        },
        {
          "title": "Estudiantes Regulares UNA Táchira",
          "url": "https://whatsapp.com/channel/0029VbCZE6RFy725RushIo1T",
          "host": "Canal de WhatsApp"
        }
      ]
    }
  ],
  "concepts": [
    {
      "id": "tp",
      "short": "TP",
      "name": "Trabajo Práctico",
      "what": "Es una tarea que haces en casa, con tiempo, para demostrar que lograste uno o varios objetivos de la asignatura. Tiene una fecha límite fija.",
      "example": "115 TP2: comprensión lectora y redacción académica. Fecha límite: 07/11/2026. Tienes semanas para trabajarlo, pero debes entregarlo ese día a más tardar.",
      "steps": [
        {
          "title": "Descarga el enunciado",
          "detail": "Búscalo en la página del SDA con el código de tu asignatura. Revisa qué objetivos evalúa."
        },
        {
          "title": "Hazlo con calma",
          "detail": "Usa el material instruccional y sigue lo que indique tu asesor. Cita tus fuentes si te lo piden."
        },
        {
          "title": "Envíalo por correo",
          "detail": "A tu asesor, con copia a la sede, antes de la fecha límite. Va en un solo PDF, salvo que tu asesor pida otra cosa, como en 116, que se entrega por enlace."
        },
        {
          "title": "Prepárate para defenderlo",
          "detail": "El asesor puede convocarte a una verificación para que expliques tu trabajo."
        }
      ]
    },
    {
      "id": "tsp",
      "short": "TSP",
      "name": "Trabajo Sustitutivo de Prueba",
      "what": "Reemplaza al examen: en vez de presentar una prueba en el aula, resuelves un trabajo en casa en poco tiempo. La fecha del cronograma es el día en que se publica, no el día de entrega.",
      "example": "177 TSP2: el SDA lo publica el 14/11/2026. Con 24 horas de plazo, debes entregarlo a más tardar el 15/11/2026.",
      "steps": [
        {
          "title": "El SDA lo publica",
          "detail": "Ese día entra a la página del SDA y descarga el TSP de tu asignatura. Está en la sección de trabajos sustitutivos."
        },
        {
          "title": "Corre el tiempo",
          "detail": "Normalmente tienes 24 horas, pero el plazo exacto lo indica cada enunciado. Léelo primero."
        },
        {
          "title": "Entrega al día siguiente",
          "detail": "Envía un solo PDF a tu asesor, con copia a la sede, antes de que venza el plazo."
        },
        {
          "title": "Compara con el MR",
          "detail": "Después se publica el Modelo de Respuesta y puedes revisar qué lograste."
        }
      ]
    },
    {
      "id": "mr",
      "short": "MR",
      "name": "Modelo de Respuesta",
      "what": "Es la solución oficial de un TP o TSP. Muestra las respuestas correctas y los criterios para corregir cada objetivo. Se publica después de la evaluación, así que no está disponible mientras resuelves.",
      "example": "Entregaste tu TSP1 de Matemática. Días después sale el MR: lo comparas pregunta por pregunta y ves qué objetivos lograste antes de que te llegue la nota.",
      "steps": [
        {
          "title": "Entregas tu trabajo",
          "detail": "Primero se cierra la evaluación. El MR no aparece antes."
        },
        {
          "title": "Sale el MR",
          "detail": "Lo publica el SDA en su sección de claves y modelos de respuesta. Búscalo por el código de tu asignatura."
        },
        {
          "title": "Comparas tus respuestas",
          "detail": "Revisa objetivo por objetivo: qué hiciste bien y dónde te equivocaste."
        },
        {
          "title": "Estudias lo que faltó",
          "detail": "Te sirve para preparar lo que viene y para aclarar dudas con tu asesor."
        }
      ]
    },
    {
      "id": "plan",
      "short": "Plan de curso",
      "name": "Plan de curso",
      "what": "Es el documento de la asignatura con sus objetivos y contenidos. Cada asesor indica cómo trabaja: algunos publican su propia metodología, como el de 116 en su blog. Siempre vale lo que diga tu asesor.",
      "example": "Abre la sección de tu carrera, elige el semestre y toca \"Plan de curso\" al lado de la asignatura. Se descarga en PDF.",
      "steps": [
        {
          "title": "Busca tu carrera",
          "detail": "Ábrela en el menú Carreras. Las asignaturas están ordenadas por semestre."
        },
        {
          "title": "Descarga el plan",
          "detail": "Hay un botón por asignatura. No necesitas cuenta de Google."
        },
        {
          "title": "Pregunta cómo evalúa tu asesor",
          "detail": "Revisa si la asignatura lleva TP, TSP o prueba. Si tu asesor tiene su propia metodología, sigue la suya."
        },
        {
          "title": "Anota tus fechas",
          "detail": "Cruza lo que sabes con el cronograma general para organizarte."
        }
      ]
    }
  ],
  "faq": [
    {
      "q": "¿Qué es el SDA y dónde veo los TSP?",
      "a": "Es el Subprograma de Diseño Académico de la UNA. Publica los planes de curso, los TP, los TSP y los modelos de respuesta. Aquí está su [página de TSP](https://subprogramadisenoacademicouna826543778.wordpress.com/trabajos-sustitutivos-de-pruebas/)."
    },
    {
      "q": "¿Dónde están los modelos de respuesta?",
      "a": "En la sección de [claves y modelos de respuesta](https://subprogramadisenoacademicouna826543778.wordpress.com/contacto/) del SDA, ordenados por rango de código de asignatura."
    },
    {
      "q": "¿La fecha de un TSP es para entregarlo?",
      "a": "No. En el cronograma esa fecha es la publicación. Desde ese momento corre el plazo, normalmente 24 horas. Este portal te muestra las dos fechas, pero el plazo exacto es el que indica el enunciado."
    },
    {
      "q": "¿De dónde salen las fechas?",
      "a": "Del [calendario de evaluaciones 2026-2](https://drive.google.com/file/d/1Ucuari8-J54Jogja38esa15wKTki61Sq/view) de la UNA (reprogramación aprobada en la Resolución C.D. 0794). Si tu asesor indica otra fecha, vale la de tu asesor."
    },
    {
      "q": "¿Qué es la verificación?",
      "a": "Después de entregar, el asesor puede convocarte, en persona o por internet, para que expliques tu trabajo. Si te convoca y no vas, pierdes ese objetivo. Por eso conviene entender lo que entregas."
    },
    {
      "q": "¿Por qué 116 se entrega distinto?",
      "a": "El Ing. Danny Colmenares trabaja con su propia metodología, publicada en su blog. Los trabajos se hacen en herramientas en línea, como Google Docs, y se entrega el enlace compartido en vez de un PDF. Cada objetivo va en un correo aparte, con tu nombre, cédula, asignatura y objetivo."
    },
    {
      "q": "¿Qué significan U.C. y \"requiere\"?",
      "a": "U.C. son unidades de crédito: el peso de cada asignatura. \"Requiere\" es la prelación: la asignatura que debes aprobar antes de inscribir esta. Hay un máximo de U.C. por semestre: 22 en la 281 y 24 en la 280."
    },
    {
      "q": "¿Las carreras 281 y 280 ven lo mismo?",
      "a": "No todo. Comparten varias asignaturas, pero la 117 es del Semestre I en la 281 y del Semestre III en la 280, y la 107 Lógica solo está en la 280. En los trabajos de la 280, algunos los corrige un profesor de nivel central."
    },
    {
      "q": "¿Cómo sé si estoy inscrito?",
      "a": "Consulta el [listado de alumnos validados](https://sites.google.com/view/registrounatachira/listado-de-validados)."
    },
    {
      "q": "¿Dónde consigo los libros y las guías?",
      "a": "En el [material instruccional](https://materialinstruccionalunagratis.wordpress.com/about/). Si quieres practicar, también hay [pruebas de otros semestres](https://de1estudianteaotro.blogspot.com/2021/05/blog-post.html)."
    },
    {
      "q": "¿Cuándo atienden en la sede?",
      "a": "Viernes de 1 a 5 p. m. y sábados de 8 a. m. a 12 m."
    },
    {
      "q": "¿Este sitio es de la UNA?",
      "a": "No. Lo hacemos estudiantes para ayudarnos. Si algo no coincide con lo que dice tu asesor, vale lo que diga tu asesor."
    }
  ],
  "mistakes": [
    "Olvidar la copia a la sede.",
    "Enviar fotos o varios archivos. Va un solo PDF, o el enlace si tu asesor trabaja así.",
    "Cambiar el orden del asunto o del nombre del archivo.",
    "Dejarlo para el último minuto, sobre todo en un TSP."
  ]
};
