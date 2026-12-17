export const WORLD_ACTIVITIES = {
  1: {
    intro:
      '¡Es momento de demostrar lo que has aprendido! Después de leer la información y completar el juego de este mundo, realiza las siguientes actividades para poner a prueba tus conocimientos y desbloquear el Mundo 2.',
    activities: [
      {
        id: 'm1-a1',
        type: 'match',
        title: 'Actividad 1: Une cada método anticonceptivo con su categoría correspondiente.',
        options: [
          'A. Métodos naturales',
          'B. Dispositivos intrauterinos',
          'C. Métodos hormonales',
        ],
        items: [
          { prompt: 'Dispositivo intrauterino de cobre', answer: 'B. Dispositivos intrauterinos' },
          { prompt: 'Píldora anticonceptiva', answer: 'C. Métodos hormonales' },
          { prompt: 'Método del calendario', answer: 'A. Métodos naturales' },
        ],
      },
      {
        id: 'm1-a2',
        type: 'fill',
        title:
          'Actividad 2: Lee la situación y completa la explicación con las palabras disponibles.',
        context:
          'Situación: Una persona cree que la píldora del día después debe tomarse diariamente para prevenir un embarazo, igual que una píldora anticonceptiva de uso regular.',
        bank: ['emergencia', 'uso regular'],
        sentences: [
          {
            parts: [
              'La píldora del día después es un método de ',
              ', por lo que no debe utilizarse como método anticonceptivo de ',
              '.',
            ],
            answers: ['emergencia', 'uso regular'],
          },
        ],
      },
    ],
  },
  2: {
    intro:
      '¡Es momento de demostrar lo que has aprendido! Después de leer la información y completar el juego de este mundo, realiza las siguientes actividades para poner a prueba tus conocimientos y desbloquear el Mundo 3.',
    activities: [
      {
        id: 'm2-a1',
        type: 'match',
        title: 'Actividad 1: Relaciona cada concepto con su descripción.',
        options: [
          'Expulsión del semen a través del pene.',
          'Pueden ocurrir durante el sueño sin estar necesariamente relacionadas con un estímulo de contenido sexual.',
          'Sensación de placer intenso que forma parte de la respuesta sexual.',
        ],
        items: [
          {
            prompt: 'Erecciones nocturnas',
            answer:
              'Pueden ocurrir durante el sueño sin estar necesariamente relacionadas con un estímulo de contenido sexual.',
          },
          {
            prompt: 'Orgasmo',
            answer: 'Sensación de placer intenso que forma parte de la respuesta sexual.',
          },
          {
            prompt: 'Eyaculación',
            answer: 'Expulsión del semen a través del pene.',
          },
        ],
      },
      {
        id: 'm2-a2',
        type: 'classify',
        title: 'Actividad 2: Arrastra o ubica cada tarjeta en el grupo correspondiente.',
        categories: [
          'Situaciones o experiencias que pueden presentarse en la sexualidad masculina.',
          'Factores que pueden disminuir el deseo sexual y dificultar la excitación.',
          'Aspectos que contribuyen al bienestar en las relaciones.',
        ],
        cards: [
          {
            text: 'Estrés.',
            answer: 'Factores que pueden disminuir el deseo sexual y dificultar la excitación.',
          },
          {
            text: 'Nervios.',
            answer: 'Factores que pueden disminuir el deseo sexual y dificultar la excitación.',
          },
          {
            text: 'Preocupaciones.',
            answer: 'Factores que pueden disminuir el deseo sexual y dificultar la excitación.',
          },
          {
            text: 'Comunicación y bienestar.',
            answer: 'Aspectos que contribuyen al bienestar en las relaciones.',
          },
          {
            text: 'Momentos en los que no se siente deseo sexual.',
            answer: 'Situaciones o experiencias que pueden presentarse en la sexualidad masculina.',
          },
        ],
      },
    ],
  },
  3: {
    intro:
      '¡Es momento de demostrar lo que has aprendido! Después de leer la información y completar el juego de este mundo, realiza las siguientes actividades para poner a prueba tus conocimientos y desbloquear el Mundo 4.',
    activities: [
      {
        id: 'm3-a1',
        type: 'fill',
        title: 'Actividad 1: Completa las frases con las palabras del banco.',
        bank: ['primera', 'vaginal', 'protección anticonceptiva', 'elástico', 'placer'],
        sentences: [
          {
            parts: [
              'Una mujer puede quedar embarazada desde la ',
              ' relación sexual ',
              ' sin ',
              '.',
            ],
            answers: ['primera', 'vaginal', 'protección anticonceptiva'],
          },
          {
            parts: [
              'La vagina es un órgano ',
              ' y su tamaño no determina el ',
              ' sexual.',
            ],
            answers: ['elástico', 'placer'],
          },
        ],
      },
      {
        id: 'm3-a2',
        type: 'classify',
        title: 'Actividad 2: Ubica cada tarjeta en su categoría (Información correcta o Mito).',
        note: 'Nota informativa: La menstruación no impide tener prácticas sexuales. Sin embargo, durante cualquier práctica sexual pueden existir riesgos de transmisión de ITS; el preservativo ayuda a reducirlos.',
        categories: ['Información correcta', 'Mito'],
        cards: [
          {
            text: 'El himen puede presentar variaciones naturales entre las mujeres.',
            answer: 'Información correcta',
          },
          {
            text: 'La ausencia del himen demuestra que una mujer ha tenido relaciones sexuales.',
            answer: 'Mito',
          },
          {
            text: 'La apariencia del himen no permite establecer si una persona ha tenido relaciones sexuales.',
            answer: 'Información correcta',
          },
          {
            text: 'La menstruación por sí misma no causa infecciones en la pareja.',
            answer: 'Información correcta',
          },
          {
            text: 'La menstruación siempre provoca infecciones en la pareja.',
            answer: 'Mito',
          },
          {
            text: 'La menstruación impide que las mujeres puedan tener prácticas sexuales.',
            answer: 'Mito',
          },
        ],
      },
      {
        id: 'm3-a3',
        type: 'match',
        title: 'Actividad 3: Relaciona cada prejuicio con la idea que permite desmontarlo.',
        options: [
          'Expresar la sexualidad es un derecho y no determina el valor de una persona.',
          'Todas las personas merecen respeto y no deben ser juzgadas por expresar sus deseos.',
        ],
        items: [
          {
            prompt: 'Las mujeres deben ocultar sus deseos sexuales para evitar críticas.',
            answer:
              'Todas las personas merecen respeto y no deben ser juzgadas por expresar sus deseos.',
          },
          {
            prompt: 'El valor de una mujer depende de si expresa o no su deseo sexual.',
            answer:
              'Expresar la sexualidad es un derecho y no determina el valor de una persona.',
          },
        ],
      },
    ],
  },
  4: {
    intro:
      '¡Es momento de demostrar lo que has aprendido! Después de leer la información y completar el juego de este mundo, realiza las siguientes actividades para poner a prueba tus conocimientos y desbloquear el Mundo 5.',
    activities: [
      {
        id: 'm4-a1',
        type: 'classify',
        title:
          'Actividad 1: Clasifica cada afirmación en Información correcta o Creencia equivocada.',
        categories: ['Información correcta', 'Creencia equivocada'],
        cards: [
          {
            text: 'El placer puede experimentarse de diferentes maneras.',
            answer: 'Información correcta',
          },
          {
            text: 'El placer puede imponerse a otra persona.',
            answer: 'Creencia equivocada',
          },
          {
            text: 'Cada persona puede experimentar el placer de manera diferente.',
            answer: 'Información correcta',
          },
          {
            text: 'La pareja debe alcanzar el orgasmo al mismo tiempo para tener una experiencia satisfactoria.',
            answer: 'Creencia equivocada',
          },
        ],
      },
      {
        id: 'm4-a2',
        type: 'fill',
        title:
          'Actividad 2: Lee cada situación y completa la explicación con las palabras disponibles.',
        bank: ['deseo', 'percepción', 'decisiones', 'orgasmo', 'satisfactoria'],
        sentences: [
          {
            context: 'Situación 1: Una persona está bajo los efectos de sustancias psicoactivas.',
            parts: [
              'Las sustancias psicoactivas pueden modificar el ',
              ' y la ',
              ', además de afectar la capacidad de tomar ',
              ' y reconocer situaciones de riesgo.',
            ],
            answers: ['deseo', 'percepción', 'decisiones'],
          },
          {
            context: 'Situación 2: Una pareja no alcanza el orgasmo al mismo tiempo.',
            parts: [
              'No es necesario alcanzar el ',
              ' al mismo tiempo para que la experiencia sea ',
              '.',
            ],
            answers: ['orgasmo', 'satisfactoria'],
          },
        ],
      },
      {
        id: 'm4-a3',
        type: 'order',
        title:
          'Actividad 3: Ordena los siguientes fragmentos para formar la frase completa sobre el preservativo.',
        items: [
          'Las sensaciones.',
          'El preservativo.',
          'Pero no elimina por completo.',
          'Puede disminuir ligeramente la sensibilidad en algunas personas.',
        ],
        answer: [
          'El preservativo.',
          'Puede disminuir ligeramente la sensibilidad en algunas personas.',
          'Pero no elimina por completo.',
          'Las sensaciones.',
        ],
      },
    ],
  },
  5: {
    intro:
      '¡Es momento de demostrar lo que has aprendido! Después de leer la información y completar el juego de este mundo, realiza las siguientes actividades para poner a prueba tus conocimientos y desbloquear el Mundo 6.',
    activities: [
      {
        id: 'm5-a1',
        type: 'classify',
        title:
          'Actividad 1: Arrastra o ubica cada tarjeta descriptiva en la vía de transmisión correspondiente.',
        categories: ['Durante el embarazo', 'Durante el parto', 'Mediante sangre'],
        cards: [
          {
            text: 'Algunas ITS pueden transmitirse de madre a hijo antes del nacimiento.',
            answer: 'Durante el embarazo',
          },
          {
            text: 'Algunas ITS pueden transmitirse de madre a hijo durante el nacimiento.',
            answer: 'Durante el parto',
          },
          {
            text: 'Transmisión mediante sangre o productos sanguíneos infectados.',
            answer: 'Mediante sangre',
          },
        ],
      },
    ],
  },
  6: {
    intro:
      '¡Es momento de demostrar lo que has aprendido! Después de leer la información y completar el juego de este mundo, realiza las siguientes actividades para poner a prueba tus conocimientos y desbloquear el final.',
    activities: [
      {
        id: 'm6-a1',
        type: 'fill',
        title: 'Actividad 1: Completa las afirmaciones con las palabras del banco.',
        bank: [
          'apariencia',
          'vestir',
          'comportamiento',
          'orientación',
          'decisión',
          'determina',
        ],
        sentences: [
          {
            parts: [
              'No es posible identificar la orientación sexual de una persona por su ',
              ' física, su forma de ',
              ' o su ',
              '.',
            ],
            answers: ['apariencia', 'vestir', 'comportamiento'],
          },
          {
            parts: [
              'La homosexualidad es una ',
              ' sexual que no se adquiere por influencia de otras personas ni constituye una ',
              ' que se toma.',
            ],
            answers: ['orientación', 'decisión'],
          },
          {
            parts: [
              'Tener fantasías relacionadas con personas del mismo sexo no ',
              ' necesariamente que una persona sea homosexual.',
            ],
            answers: ['determina'],
          },
        ],
      },
      {
        id: 'm6-a2',
        type: 'choice',
        title: 'Actividad 2: Selecciona la cifra correcta.',
        prompt:
          'Según el video, se han observado comportamientos homosexuales en más de ____ especies animales.',
        options: ['50', '100', '500', '1.000'],
        answer: '500',
      },
      {
        id: 'm6-a3',
        type: 'fill',
        title: 'Actividad 3: Completa el mensaje de convivencia con las palabras correspondientes.',
        bank: ['armoniosa', 'respeto', 'aceptación', 'ocultación', 'imposición'],
        sentences: [
          {
            parts: [
              'Una convivencia social más ',
              ', basada en el ',
              ' y la ',
              '.',
            ],
            answers: ['armoniosa', 'respeto', 'aceptación'],
          },
        ],
      },
    ],
  },
}
