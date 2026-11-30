export interface Prenda {
  id: string;
  nombre: string;
  categoria: 'vestidos' | 'conjuntos' | 'enterizos' | 'blusas' | 'casual';
  categoriaLabel: string;
  precioCOP: number;
  precioAnteriorCOP?: number;
  descripcion: string;
  tela: string;
  tallas: string[];
  colores: { nombre: string; hex: string }[];
  imagenes: string[];
  badge?: 'Nuevo' | 'Bestseller' | 'Exclusivo' | 'Edición Limitada';
  destacada: boolean;
  calificacion: number;
  numResenas: number;
}

export interface ItemCarrito {
  prendaId: string;
  nombre: string;
  precioCOP: number;
  talla: string;
  color: string;
  imagen: string;
  cantidad: number;
}

export interface ClientePedido {
  nombre: string;
  telefono: string;
  ciudad: string;
  direccion: string;
  metodoPago: 'nequi' | 'daviplata' | 'transferencia' | 'contraentrega';
  notas?: string;
}
