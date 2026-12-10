const SA4_DATA = {
  matching: [
    {
      id: "m1",
      term: "Calentamiento global",
      def: "Aumento de la temperatura media del planeta por el incremento de gases de efecto invernadero (como el CO₂)."
    },
    {
      id: "m2",
      term: "Sobreexplotación del agua",
      def: "Extracción de agua dulce a un ritmo superior a su reposición natural en ríos, lagos o acuíferos."
    },
    {
      id: "m3",
      term: "Deforestación y erosión",
      def: "Pérdida de cubierta vegetal que deja el suelo desprotegido frente al viento y la lluvia, reduciendo su fertilidad."
    },
    {
      id: "m4",
      term: "Desarrollo sostenible",
      def: "Satisfacer las necesidades del presente sin comprometer la capacidad de las generaciones futuras."
    },
    {
      id: "m5",
      term: "Reserva de la biosfera",
      def: "Espacio reconocido por la UNESCO que combina conservación de ecosistemas con uso sostenible y vida local."
    },
    {
      id: "m6",
      term: "Vulnerabilidad y exposición",
      def: "Grado de fragilidad de una población o territorio y presencia de personas o bienes ante un riesgo natural."
    }
  ],
  hangman: [
    {
      word: "DESERTIFICACION",
      clue: "Degradación de las tierras en zonas áridas, semiáridas y subhúmedas secas por factores climáticos y humanos."
    },
    {
      word: "SOSTENIBILIDAD",
      clue: "Equilibrio entre el bienestar social, el desarrollo económico y la protección del medio ambiente."
    },
    {
      word: "ACUIFERO",
      clue: "Formación geológica subterránea capaz de almacenar y transmitir agua."
    },
    {
      word: "BIOSFERA",
      clue: "Capa de la Tierra donde se desarrollan los seres vivos; base de la tarta de los ODS."
    },
    {
      word: "INUNDACION",
      clue: "Riesgo natural hidrometeorológico frecuente en el litoral mediterráneo y en zonas como Valencia."
    }
  ],
  pasapalabra: [
    { letter: "A", term: "ACUIFERO", clue: "Contiene la A · Bolsa o estrato subterráneo de agua que puede sobreexplotarse." },
    { letter: "B", term: "BIOSFERA", clue: "Empieza por B · Conjunto de seres vivos y el medio donde habitan." },
    { letter: "C", term: "CALENTAMIENTO", clue: "Empieza por C · Aumento de la temperatura media terrestre ligado a emisiones de CO₂." },
    { letter: "D", term: "DEFORESTACION", clue: "Empieza por D · Pérdida o tala masiva de masas forestales." },
    { letter: "E", term: "EROSION", clue: "Empieza por E · Desgaste y transporte de materiales del suelo por agua, viento o acción humana." },
    { letter: "O", term: "ODS", clue: "Siglas · Objetivos de Desarrollo Sostenible de la Agenda 2030." },
    { letter: "P", term: "PARIS", clue: "Empieza por P · Acuerdo climático internacional de 2015 para limitar el calentamiento global." },
    { letter: "R", term: "RIESGO", clue: "Empieza por R · Probabilidad de que un fenómeno peligroso cause daños en una sociedad." },
    { letter: "U", term: "UNESCO", clue: "Siglas · Organismo que declara las Reservas de la Biosfera." }
  ],
  quiz: [
    {
      q: "¿Qué ocurre cuando aumenta excesivamente el CO₂ y otros gases de efecto invernadero?",
      options: [
        "Se intensifica el calentamiento global y alteran los patrones climáticos.",
        "Desaparecen por completo los océanos de la superficie terrestre.",
        "Se detiene la rotación terrestre en las zonas templadas.",
        "Aumenta siempre la lluvia torrencial en todos los desiertos."
      ],
      answer: 0,
      explain: "El exceso de gases de efecto invernadero retiene más calor y acelera el calentamiento global."
    },
    {
      q: "¿Cuál es la diferencia principal entre contaminación y sobreexplotación del agua?",
      options: [
        "La contaminación degrada la calidad del agua; la sobreexplotación reduce la cantidad disponible.",
        "La contaminación solo ocurre en el mar y la sobreexplotación solo en los polos.",
        "No existe diferencia porque ambos términos significan lo mismo en Geografía.",
        "La sobreexplotación mejora la potabilidad de los ríos."
      ],
      answer: 0,
      explain: "Calidad (contaminación) y cantidad/disponibilidad (sobreexplotación) son los dos grandes problemas del agua."
    },
    {
      q: "¿Qué relación existe entre deforestación, erosión y desertificación?",
      options: [
        "Sin cubierta vegetal el suelo se erosiona más fácilmente y puede derivar en desertificación.",
        "La deforestación aumenta la fertilidad natural del suelo a largo plazo.",
        "La desertificación impide que llueva en todo el continente.",
        "Son procesos independientes sin vínculo ambiental."
      ],
      answer: 0,
      explain: "Las raíces sujetan el suelo; al perder vegetación, el suelo queda expuesto a la erosión y pierde fertilidad."
    },
    {
      q: "¿Qué caracteriza a una Reserva de la Biosfera según el enfoque de la UNESCO?",
      options: [
        "Prohíbe cualquier presencia humana y actividad económica.",
        "Busca armonizar la conservación de la biodiversidad con el desarrollo sostenible de las poblaciones locales.",
        "Es exclusivamente una base científica sin habitantes.",
        "Solo se declara en zonas de alta montaña sin vegetación."
      ],
      answer: 1,
      explain: "Las Reservas de la Biosfera integran conservación ambiental y desarrollo humano sostenible."
    },
    {
      q: "En el análisis de riesgos naturales, ¿a qué se refiere la vulnerabilidad?",
      options: [
        "A la fragilidad o susceptibilidad de una población o infraestructura a sufrir daños.",
        "A la fuerza sísmica medida exclusivamente en la escala de Richter.",
        "A la distancia entre un río y el océano.",
        "A la temperatura media anual de una comarca."
      ],
      answer: 0,
      explain: "El riesgo depende tanto de la peligrosidad del fenómeno como de la exposición y vulnerabilidad."
    }
  ]
};
