const peliculas = [
  {
    id: 1,
    title: "Who's That Knocking at My Door",
    year: 1967,
    description: "Un joven de Little Italy intenta llevar una vida normal bajo el peso constante de su educación católica y las expectativas de su entorno. Cuando se enamora de una mujer que no encaja dentro de los valores tradicionales de su barrio, comienza un conflicto interno marcado por la culpa, el deseo y el miedo al rechazo. A través de su relaciones personales, la película expone el choque entre libertad individual y presión social.",
    poster: "whos-that-knocking.jpg",
    banner: "whos-that-knocking-banner.jpg"
  },
  {
    id: 2,
    title: "Boxcar Bertha",
    year: 1972,
    description: "Durante los años más duros de la Gran Depresión, una joven sin hogar recorre Estados Unidos sobreviviendo como puede hasta cruzarse con un líder sindical. Juntos se ven arrastrados a un mundo de violencia, robos y persecuciones, donde luchar por la justicia social tiene un precio alto. La historia mezcla romance y rebelión en una América marcada por la desigualdad.",
    poster: "boxcar-bertha.jpg",
    banner: "boxcar-bertha-banner.jpg"
  },
  {
    id: 2,
    title: "Mean Streets",
    year: 1973,
    description: "Charlie crece en un vecindario donde la mafia impone sus propias reglas y la religión promete redención. Dividido entre el crimen y su conciencia moral, intenta proteger a su impulsivo amigo mientras asciende en el mundo delictivo. La película retrata una juventud atrapada entre el deseo de prosperar y el miedo constante a perderlo todo.",
    poster: "mean-streets.jpg",
    banner: "mean-streets-banner.jpg"
  },
  {
    id: 1,
    title: "Alice Doesn't Live Here Anymore",
    year: 1974,
    description: "Tras quedar viuda, Alice abandona su vida anterior junto a su hijo en busca de independencia y una nueva identidad. En el camino enfrenta relaciones fallidas, trabajos difíciles y la frustración constante de no sentirse suficiente. Es un relato íntimo sobre madurez, resiliencia y el precio de volver a empezar.",
    poster: "alice.jpg",
    banner: "alice-banner.jpg"
  },
  {
    id: 2,
    title: "Taxi Driver",
    year: 1976,
    description: "Travis recorre cada noche una ciudad que refleja su propio deterioro interior. Incapaz de conectar con otros, va desarrollando una obsesión por limpiar aquello que considera corrupción moral. Su aislamiento lo empuja lentamente hacia una explosión de violencia inevitable, convirtiendo su necesidad de propósito en una pesadilla social.",
    poster: "taxi-driver.jpg",
    banner: "taxi-driver-banner.jpg"
  },
  {
    id: 1,
    title: "New York, New York",
    year: 1977,
    description: "Un saxofonista ambicioso conoce a una joven cantante tan determinada como él. Juntos atraviesan los altibajos del éxito y del fracaso, mientras la música se convierte tanto en refugio como en fuente de conflicto. La historia muestra cómo el amor puede deteriorarse cuando los sueños personales crecen demasiado.",
    poster: "new-york-new-york.jpg",
    banner: "new-york-new-york-banner.jpg"
  },
  {
    id: 1,
    title: "Raging Bull",
    year: 1980,
    description: "Jake LaMotta es temido en el ring y temido en su hogar. Su incapacidad para controlar sus impulsos destruye todo vínculo personal que construye. La película es un descenso brutal a la mente de un hombre consumido por la inseguridad, los celos y la autodestrucción.",
    poster: "raging-bull.jpg",
    banner: "raging-bull-banner.jpg"
  },
  {
    id: 3,
    title: "The King of Comedy",
    year: 1982,
    description: "Rupert vive convencido de que está destinado a la fama. Ausente de la realidad, se crea fantasías donde triunfa como estrella televisiva, hasta que decide forzar su propio destino con acciones extremas. El film es una crítica incómoda sobre el culto a la celebridad.",
    poster: "king-of-comedy.jpg",
    banner: "king-of-comedy-banner.jpg"
  },
  {
    id: 3,
    title: "After Hours",
    year: 1985,
    description: "Lo que comienza como una cita casual se convierte en una noche interminable donde cada situación es más absurda que la anterior. Atrapado en la ciudad, el protagonista vive una pesadilla urbana que parece no tener salida. El caos, el azar y la paranoia dominan su recorrido.",
    poster: "after-hours.jpg",
    banner: "after-hours-banner.jpg"
  },
  {
    id: 1,
    title: "The Color of Money",
    year: 1986,
    description: "Un veterano jugador de billar se propone moldear a una joven promesa, pero pronto la relación se transforma en un duelo de egos. Ambos deberán aprender que el talento no es suficiente cuando la ambición amenaza con destruirlo todo.",
    poster: "color-of-money.jpg",
    banner: "color-of-money-banner.jpg"
  },
  {
    id: 1,
    title: "The Last Temptation of Christ",
    year: 1988,
    description: "La película presenta a Jesús como un hombre lleno de dudas y contradicciones, luchando por aceptar un destino que lo supera. A través del conflicto interno, se plantea el sacrificio desde una perspectiva profundamente humana.",
    poster: "last-temptation.jpg",
    banner: "last-temptation-banner.jpg"
  },
  {
    id: 2,
    title: "Goodfellas",
    year: 1990,
    description: "Henry crece idealizando a los mafiosos de su barrio y termina formando parte de su mundo. Durante años disfruta del dinero fácil, pero el delito, las drogas y la traición terminan por atraparlo sin salida.",
    poster: "goodfellas.jpg",
    banner: "goodfellas-banner.jpg"
  },
  {
    id: 2,
    title: "Cape Fear",
    year: 1991,
    description: "Tras salir de prisión, un criminal retorna para vengarse del abogado que considera responsable de su caída. El terror psicológico se apodera de una familia que ya no sabe dónde esconderse.",
    poster: "cape-fear.jpg",
    banner: "cape-fear-banner.jpg"
  },
  {
    id: 1,
    title: "The Age of Innocence",
    year: 1993,
    description: "En una sociedad dominada por la apariencia, un hombre debe elegir entre cumplir con su deber o seguir su corazón. La historia revela cómo el amor puede convertirse en un acto de rebeldía silenciosa.",
    poster: "age-of-innocence.jpg",
    banner: "age-of-innocence-banner.jpg"
  },
  {
    id: 2,
    title: "Casino",
    year: 1995,
    description: "La ambición, el poder y el deseo conducen a la tragedia en el corazón de Las Vegas. Nada en el imperio del juego está libre de corrupción.",
    poster: "casino.jpg",
    banner: "casino-banner.jpg"
  },
  {
    id: 1,
    title: "Kundun",
    year: 1997,
    description: "Desde niño, el Dalái Lama es preparado para liderar espiritualmente a su pueblo, mientras el avance político amenaza con destruir su mundo. La película es un canto a la fe frente a la opresión.",
    poster: "kundun.jpg",
    banner: "kundun-banner.jpg"
  },
  {
    id: 3,
    title: "Bringing Out the Dead",
    year: 1999,
    description: "Un paramédico atraviesa la ciudad recogiendo cuerpos y recuerdos que no puede borrar. Cada noche es una lucha contra la culpa y la fatiga mental.",
    poster: "bringing-out-the-dead.jpg",
    banner: "bringing-out-the-dead-banner.jpg"
  },
  {
    id: 2,
    title: "Gangs of New York",
    year: 2002,
    description: "En una ciudad marcada por la violencia, un joven regresa para ajustar cuentas. Las batallas callejeras y la política se mezclan en una historia de venganza y poder.",
    poster: "gangs-of-new-york.jpg",
    banner: "gangs-of-new-york-banner.jpg"
  },
  {
    id: 3,
    title: "The Aviator",
    year: 2004,
    description: "Howard Hughes construye un imperio mientras lucha contra una mente que se rompe lentamente. El éxito no alcanza para salvarlo de sí mismo.",
    poster: "aviator.jpg",
    banner: "aviator-banner.jpg"
  },
  {
    id: 2,
    title: "The Departed",
    year: 2006,
    description: "Dos hombres viven una doble vida dentro de la policía y la mafia. Ambos están destinados a descubrir o ser descubiertos.",
    poster: "the-departed.jpg",
    banner: "the-departed-banner.jpg"
  },
  {
    id: 3,
    title: "Shutter Island",
    year: 2010,
    description: "Una investigación médica esconde una tragedia personal. La isla se convierte en un laberinto psicológico.",
    poster: "shutter-island.jpg",
    banner: "shutter-island-banner.jpg"
  },
  {
    id: 3,
    title: "Hugo",
    year: 2011,
    description: "Un niño encuentra en el cine una forma de escapar del abandono. La magia de las películas se convierte en su salvación.",
    poster: "hugo.jpg",
    banner: "hugo-banner.jpg"
  },
  {
    id: 2,
    title: "The Wolf of Wall Street",
    year: 2013,
    description: "El éxito financiero se vuelve una adicción tan destructiva como cualquier droga. La película muestra un ascenso tan vertiginoso como su caída.",
    poster: "wolf-of-wall-street.jpg",
    banner: "wolf-of-wall-street-banner.jpg"
  },
  {
    id: 3,
    title: "Silence",
    year: 2016,
    description: "La fe es puesta a prueba cuando dos misioneros enfrentan tortura y soledad. El silencio de Dios se vuelve el verdadero enemigo.",
    poster: "silence.jpg",
    banner: "silence-banner.jpg"
  },
  {
    id: 2,
    title: "The Irishman",
    year: 2019,
    description: "A través de los recuerdos de un asesino a sueldo se reconstruye la historia oculta de la mafia americana durante décadas.",
    poster: "irishman.jpg",
    banner: "irishman-banner.jpg"
  },
  {
    id: 3,
    title: "Killers of the Flower Moon",
    year: 2023,
    description: "Una investigación federal intenta frenar una serie de asesinatos sistemáticos motivados por el petróleo. La verdad expone una nación construida sobre la sangre.",
    poster: "killers-of-the-flower-moon.jpg",
    banner: "killers-of-the-flower-moon-banner.jpg"
  }
]

export default peliculas;