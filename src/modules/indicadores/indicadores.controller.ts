import { Controller, Get } from '@nestjs/common';
import { IndicadoresService } from './indicadores.service';
import { IndicadoresResponseDto } from './dto/indicador-client.dto';

@Controller('api/indicadores')
export class IndicadoresController {
  constructor(private readonly indicadoresService: IndicadoresService) {}

  @Get()
  async getIndicadores(): Promise<IndicadoresResponseDto> {
    return this.indicadoresService.obtenerIndicadores();
  }
}