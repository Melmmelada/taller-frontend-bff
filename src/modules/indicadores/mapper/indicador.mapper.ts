import { Injectable } from '@nestjs/common';
import dayjs from 'dayjs';
import {
  IndicadorApiItemDto,
  MindicadorApiResponseDto,
} from '../dto/indicador-api.dto';
import {
  CategoriaIndicador,
  IndicadorClientDto,
  IndicadoresResponseDto,
} from '../dto/indicador-client.dto';

const CLAVES_INDICADORES: (keyof MindicadorApiResponseDto)[] = [
  'uf',
  'utm',
  'dolar',
  'euro',
  'ipc',
  'libra_cobre',
  'tpm',
  'imacec',
  'tasa_desempleo',
];

@Injectable()
export class IndicadorMapper {
  toClientResponse(
    raw: MindicadorApiResponseDto | null | undefined,
  ): IndicadoresResponseDto {
    const indicadores: IndicadorClientDto[] = [];

    if (raw && typeof raw === 'object') {
      for (const clave of CLAVES_INDICADORES) {
        const item = raw[clave];
        if (item && typeof item === 'object' && 'codigo' in item) {
          indicadores.push(this.toClientItem(item));
        }
      }
    }

    return {
      actualizadoEn: this.formatearFecha(raw?.fecha, true),
      fuente: raw?.autor ?? 'mindicador.cl',
      esFallback: false,
      mensaje: 'Indicadores obtenidos correctamente desde el servicio externo.',
      indicadores,
    };
  }

  private toClientItem(item: IndicadorApiItemDto): IndicadorClientDto {
    const codigo = (item?.codigo ?? 'desconocido').toLowerCase().trim();
    const valor = typeof item?.valor === 'number' ? item.valor : 0;
    const unidad = (item?.unidad_medida ?? 'Sin unidad').trim();

    return {
      codigo,
      nombre: (item?.nombre ?? 'Indicador sin nombre').trim(),
      valor,
      valorFormateado: this.formatearValor(valor, unidad),
      unidadMedida: unidad,
      categoria: this.clasificarCategoria(codigo),
      fechaFormateada: this.formatearFecha(item?.fecha, false),
      descripcion: this.obtenerDescripcion(codigo),
    };
  }

  private formatearValor(valor: number, unidad: string): string {
    const numero = new Intl.NumberFormat('es-CL', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(valor);

    const unidadLower = unidad.toLowerCase();
    if (unidadLower.includes('peso')) return `$ ${numero}`;
    if (unidadLower.includes('dólar') || unidadLower.includes('dolar')) {
      return `US$ ${numero}`;
    }
    if (unidadLower.includes('porcentaje')) return `${numero} %`;
    return numero;
  }

  private formatearFecha(
    fecha: string | undefined,
    conHora: boolean,
  ): string {
    if (!fecha || !dayjs(fecha).isValid()) {
      return dayjs().format(conHora ? 'DD/MM/YYYY HH:mm' : 'DD/MM/YYYY');
    }
    return dayjs(fecha).format(conHora ? 'DD/MM/YYYY HH:mm' : 'DD/MM/YYYY');
  }

  private clasificarCategoria(codigo: string): CategoriaIndicador {
    if (['dolar', 'euro'].includes(codigo)) return 'Divisas';
    if (['uf', 'utm', 'ivp'].includes(codigo)) return 'Índices Tributarios';
    if (['libra_cobre'].includes(codigo)) return 'Commodities';
    return 'Macroeconomía';
  }

  private obtenerDescripcion(codigo: string): string {
    const descripciones: Record<string, string> = {
      uf: 'Unidad de cuenta reajustable según la inflación, usada en créditos, contratos y arriendos en Chile.',
      utm: 'Unidad definida en Chile para fines tributarios, multas y cálculos fiscales mensuales.',
      dolar: 'Tipo de cambio promedio observado del dólar estadounidense en el mercado cambiario chileno.',
      euro: 'Equivalencia diaria de la moneda oficial de la Eurozona expresada en pesos chilenos.',
      ipc: 'Índice de Precios al Consumidor que mide la variación mensual de precios de la canasta básica.',
      libra_cobre: 'Precio internacional de referencia de la libra de cobre, principal exportación de Chile.',
      tpm: 'Tasa de Política Monetaria fijada por el Banco Central para controlar la inflación.',
      imacec: 'Indicador Mensual de Actividad Económica que estima la evolución del PIB chileno.',
      tasa_desempleo: 'Porcentaje de la fuerza laboral nacional que se encuentra en búsqueda activa de empleo.',
    };
    return (
      descripciones[codigo] ??
      'Indicador económico oficial publicado para referencia nacional.'
    );
  }
}