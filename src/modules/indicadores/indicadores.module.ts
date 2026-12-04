import { Module } from '@nestjs/common';
import { IndicadoresController } from './indicadores.controller';
import { IndicadoresService } from './indicadores.service';
import { IndicadorMapper } from './mapper/indicador.mapper';

@Module({
  controllers: [IndicadoresController],
  providers: [IndicadoresService, IndicadorMapper],
})
export class IndicadoresModule {}