export type CategoriaIndicador =
  | 'Divisas'
  | 'Índices Tributarios'
  | 'Commodities'
  | 'Macroeconomía';

export interface IndicadorClientDto {
  codigo: string;
  nombre: string;
  valor: number;
  valorFormateado: string;
  unidadMedida: string;
  categoria: CategoriaIndicador;
  fechaFormateada: string;
  descripcion: string;
}

export interface IndicadoresResponseDto {
  actualizadoEn: string;
  fuente: string;
  esFallback: boolean;
  mensaje: string;
  indicadores: IndicadorClientDto[];
}