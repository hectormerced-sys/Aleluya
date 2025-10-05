
import type { LecturasDia, Canto, Predicador, Santo, Noticia, Horario } from '../types';

export const lecturasDelDia: LecturasDia = {
  fecha: 'Domingo, 21 de Julio de 2024',
  titulo: 'XVI Domingo del Tiempo Ordinario',
  lecturas: [
    {
      tipo: 'Primera Lectura',
      cita: 'Sabiduría 12, 13. 16-19',
      texto: 'Señor, fuera de ti, no hay otro dios que cuide de todo... Tu poder es el principio de tu justicia y por ser el Señor de todos, eres bueno con todos. Muestras tu fuerza a los que dudan de tu poder soberano y castigas la audacia de quienes lo conocen. Siendo dueño de tu poder, juzgas con moderación y nos gobiernas con gran indulgencia, porque puedes hacer cuanto quieres. Obrando así, enseñaste a tu pueblo que el justo debe ser humano y diste a tus hijos la dulce esperanza de que, en el pecado, das lugar al arrepentimiento.'
    },
    {
      tipo: 'Salmo Responsorial',
      cita: 'Salmo 85',
      texto: 'R/. Tú, Señor, eres bueno y clemente. \n\nTú, Señor, eres bueno y clemente, rico en misericordia con quien te invoca. Señor, escucha mi oración, atiende a la voz de mi súplica. \n\nTodos los pueblos vendrán para postrarse ante ti, Señor, y bendecir tu nombre, porque tú eres grande y haces maravillas, tú solo eres Dios. \n\nPero tú, Señor, eres Dios compasivo y clemente, paciente, lleno de amor y de fidelidad. Mírame y ten piedad de mí.'
    },
    {
      tipo: 'Segunda Lectura',
      cita: 'Romanos 8, 26-27',
      texto: 'Hermanos: El Espíritu nos ayuda en nuestra debilidad, porque nosotros no sabemos pedir lo que nos conviene; pero el Espíritu mismo intercede por nosotros con gemidos indecibles. Y el que sondea los corazones, sabe cuál es la intención del Espíritu, porque intercede por los santos, según la voluntad de Dios.'
    },
    {
      tipo: 'Evangelio',
      cita: 'Mateo 13, 24-43',
      texto: 'En aquel tiempo, Jesús propuso esta otra parábola a la muchedumbre: "El Reino de los cielos se parece a un hombre que sembró buena semilla en su campo; pero mientras los hombres dormían, vino un enemigo, sembró cizaña en medio del trigo y se fue. Cuando el trigo creció y se cubrió de espigas, apareció también la cizaña. Los siervos fueron a preguntarle al amo: ‘Señor, ¿no sembraste buena semilla en tu campo? ¿De dónde, pues, salió esta cizaña?’ El amo les respondió: ‘De seguro lo hizo un enemigo mío’. Ellos le dijeron: ‘¿Quieres que vayamos a arrancarla?’ Pero él les contestó: ‘No. No sea que al arrancar la cizaña, arranquen también el trigo. Dejen que crezcan juntos hasta el tiempo de la cosecha y, cuando llegue la cosecha, diré a los segadores: Arranquen primero la cizaña y átenla en gavillas para quemarla; y luego almacenen el trigo en mi granero’"...'
    }
  ]
};

export const cantos: Canto[] = [
  { id: 1, titulo: 'Pescador de Hombres', categoria: 'Misa', letra: 'Tú has venido a la orilla, no has buscado ni a sabios ni a ricos...', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, titulo: 'Tan Cerca de Mí', categoria: 'Misa', letra: 'Tan cerca de mí, tan cerca de mí, que hasta lo puedo tocar, Jesús está aquí...', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, titulo: 'Alma Misionera', categoria: 'Misa', letra: 'Señor, toma mi vida nueva antes de que la espera desgaste años en mí...', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
  { id: 4, titulo: 'Cantemos al Amor de los Amores', categoria: 'Adoración', letra: 'Cantemos al Amor de los amores, cantemos al Señor. ¡Dios está aquí! Venid, adoradores, adoremos a Cristo Redentor...', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3' },
  { id: 5, titulo: 'Bendito, Bendito', categoria: 'Adoración', letra: 'Bendito, bendito, bendito sea Dios, los ángeles cantan y alaban a Dios...', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3' },
  { id: 6, titulo: 'Nadie te ama como yo', categoria: 'Adoración', letra: 'Cuánto he esperado este momento, cuánto he esperado que estuvieras así...', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3' },
];

export const predicadores: Predicador[] = [
  {
    id: 1,
    nombre: 'Fray Hector Flores',
    predicaciones: [
      { titulo: 'El Amor que Transforma', descripcion: 'Una reflexión sobre la parábola del buen samaritano y su aplicación en nuestra vida diaria.', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3' }
    ]
  },
  {
    id: 2,
    nombre: 'Fray Juan Duque',
    predicaciones: [
      { titulo: 'La Fe en Tiempos de Prueba', descripcion: 'Cómo mantener la fe firme ante las adversidades del mundo moderno.', audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' }
    ]
  }
];

export const santos: Santo[] = [
  { id: 1, nombre: 'San Ramón Nonato', fecha: '31 de Agosto', bio: 'Patrono de las parturientas, las matronas, los niños y las personas acusadas falsamente. Fue un religioso mercedario que se ofreció como rehén a cambio de la libertad de los cautivos.', imagenUrl: 'https://picsum.photos/seed/santo1/400/400', podcastUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3' },
  { id: 2, nombre: 'Santa Teresita del Niño Jesús', fecha: '1 de Octubre', bio: 'Carmelita descalza, doctora de la Iglesia, y patrona de las misiones. Su "caminito" de confianza y amor ha inspirado a millones.', imagenUrl: 'https://picsum.photos/seed/santo2/400/400', podcastUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3' },
  { id: 3, nombre: 'San Juan Bosco', fecha: '31 de Enero', bio: 'Fundador de la Congregación Salesiana y un apóstol incansable de la juventud. Dedicó su vida a la educación y evangelización de los jóvenes pobres.', imagenUrl: 'https://picsum.photos/seed/santo3/400/400', podcastUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3' },
];

export const noticias: Noticia[] = [
    { id: 1, titulo: 'Inicio de la Catequesis 2024-2025', resumen: 'Las inscripciones para el nuevo año de catequesis ya están abiertas. Acércate a la oficina parroquial para más información.', fecha: '20 Jul, 2024', imagenUrl: 'https://picsum.photos/seed/news1/400/250' },
    { id: 2, titulo: 'Jornada de Confesiones', resumen: 'Este sábado tendremos una jornada especial de confesiones de 9 AM a 12 PM en el templo parroquial.', fecha: '18 Jul, 2024', imagenUrl: 'https://picsum.photos/seed/news2/400/250' },
    { id: 3, titulo: 'Campaña de Recolección de Alimentos', resumen: 'Agradecemos a todos los que colaboraron en la campaña del kilo. ¡Su generosidad ayuda a muchas familias!', fecha: '15 Jul, 2024', imagenUrl: 'https://picsum.photos/seed/news3/400/250' },
];

export const horarios: Horario[] = [
    { actividad: 'Misas Dominicales', dias: 'Domingos', hora: '8:00 AM, 10:00 AM, 5:00 PM' },
    { actividad: 'Misas Semanales', dias: 'Lunes a Sábado', hora: '5:00 PM' },
    { actividad: 'Adoración al Santísimo', dias: 'Jueves', hora: '4:00 PM (antes de la misa)' },
    { actividad: 'Rezo del Santo Rosario', dias: 'Lunes a Sábado', hora: '4:30 PM' },
    { actividad: 'Horario de Oficina', dias: 'Lunes a Viernes', hora: '9:00 AM - 12:00 PM / 2:00 PM - 4:00 PM' },
];

export const informacionSacramentos = {
    bautizos: 'Los bautizos se realizan los segundos y cuartos sábados de cada mes. Es indispensable realizar el curso pre-bautismal. Para más información, contactar la oficina parroquial.',
    matrimonios: 'Las parejas que deseen contraer matrimonio deben contactar la oficina parroquial con al menos seis meses de antelación para iniciar el proceso y el cursillo pre-matrimonial.'
};

export const avisosParroquiales = [
    "Recuerden que el uso de mascarilla es opcional pero recomendado en espacios cerrados.",
    "Se necesitan voluntarios para el coro de la misa de niños. ¡Anímate a servir con tu voz!",
    "El próximo retiro de Emaús para hombres será en Octubre. Pronto daremos más detalles."
];
