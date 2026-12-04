import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';
import dayjs from 'dayjs';
import { MindicadorApiResponseDto } from './dto/indicador-api.dto';
import { IndicadoresResponseDto } from './dto/indicador-client.dto';
import { IndicadorMapper } from './mapper/indicador.mapper';

@Injectable()
export class IndicadoresService {
  private readonly logger = new Logger(IndicadoresService.name);
  private readonly apiUrl = 'https://mindicador.cl/api';

  constructor(private readonly mapper: IndicadorMapper) {}

  async obtenerIndicadores(): Promise<IndicadoresResponseDto> {
    try {
      const response = await axios.get<MindicadorApiResponseDto>(this.apiUrl, {
        timeout: 5000,
      });
      return this.mapper.toClientResponse(response.data);
    } catch (error) {
      const detalle =
        error instanceof Error ? error.message : 'Error de conexión desconocido';
      this.logger.warn(
        `Fallo al consultar mindicador.cl (${detalle}). Activando respuesta fallback.`,
      );
      return this.generarFallback();
    }
  }

  private generarFallback(): IndicadoresResponseDto {
    const hoy = dayjs().format('DD/MM/YYYY');
    return {
      actualizadoEn: dayjs().format('DD/MM/YYYY HH:mm'),
      fuente: 'Respaldo local (BFF Fallback)',
      esFallback: true,
      mensaje:
        'La API externa no está disponible en este momento. Se muestran valores referenciales de respaldo.',
      indicadores: [
        {
          codigo: 'uf',
          nombre: 'Unidad de fomento (UF)',
          valor: 38500,
          valorFormateado: '$ 38.500,00',
          unidadMedida: 'Pesos',
          categoria: 'Índices Tributarios',
          fechaFormateada: hoy,
          descripcion:
            'Valor referencial de respaldo cargado por el mecanismo de resiliencia del BFF.',
        },
        {
          codigo: 'dolar',
          nombre: 'Dólar observado',
          valor: 970,
          valorFormateado: '$ 970,00',
          unidadMedida: 'Pesos',
          categoria: 'Divisas',
          fechaFormateada: hoy,
          descripcion:
            'Valor referencial de respaldo cargado por el mecanismo de resiliencia del BFF.',
        },
        {
          codigo: 'utm',
          nombre: 'Unidad Tributaria Mensual (UTM)',
          valor: 67294,
          valorFormateado: '$ 67.294,00',
          unidadMedida: 'Pesos',
          categoria: 'Índices Tributarios',
          fechaFormateada: hoy,
          descripcion:
            'Valor referencial de respaldo cargado por el mecanismo de resiliencia del BFF.',
        },
      ],
    };
  }
}