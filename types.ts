
export type Section = 
  | 'home'
  | 'lecturas'
  | 'adoracion'
  | 'calendario'
  | 'cantos'
  | 'predicacion'
  | 'santos'
  | 'parroquia'
  | 'radio';

export interface Lectura {
  tipo: string;
  cita: string;
  texto: string;
}

export interface LecturasDia {
  fecha: string;
  titulo: string;
  lecturas: Lectura[];
}

export interface Canto {
  id: number;
  titulo: string;
  categoria: 'Misa' | 'Adoración';
  letra: string;
  audioUrl: string;
}

export interface Predicador {
  id: number;
  nombre: string;
  predicaciones: {
    titulo: string;
    descripcion: string;
    audioUrl: string;
  }[];
}

export interface Santo {
  id: number;
  nombre: string;
  fecha: string;
  bio: string;
  imagenUrl: string;
  podcastUrl: string;
}

export interface Noticia {
    id: number;
    titulo: string;
    resumen: string;
    fecha: string;
    imagenUrl: string;
}

export interface Horario {
    actividad: string;
    dias: string;
    hora: string;
    lugar?: string;
}