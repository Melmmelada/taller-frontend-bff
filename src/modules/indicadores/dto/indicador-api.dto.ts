export interface IndicadorApiItemDto {
  codigo: string;
  nombre: string;
  unidad_medida: string;
  fecha: string;
  valor: number;
}

export interface MindicadorApiResponseDto {
  version?: string;
  autor?: string;
  fecha?: string;
  uf?: IndicadorApiItemDto;
  ivp?: IndicadorApiItemDto;
  dolar?: IndicadorApiItemDto;
  dolar_intercambio?: IndicadorApiItemDto;
  euro?: IndicadorApiItemDto;
  ipc?: IndicadorApiItemDto;
  utm?: IndicadorApiItemDto;
  imacec?: IndicadorApiItemDto;
  tpm?: IndicadorApiItemDto;
  libra_cobre?: IndicadorApiItemDto;
  tasa_desempleo?: IndicadorApiItemDto;
  bitcoin?: IndicadorApiItemDto;
}