import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { NegotiationService } from './negotiation.service';
import { AnalyzeNegotiationDto } from './dto/analyze.dto';
import { AnalysisResult } from './entities/analysis-result.entity';

@Controller('negotiation')
export class NegotiationController {
  constructor(private readonly negotiationService: NegotiationService) {}

  @Post('analyze')
  @HttpCode(HttpStatus.OK)
  async analyze(@Body() dto: AnalyzeNegotiationDto): Promise<AnalysisResult> {
    return this.negotiationService.analyzeNegotiation(dto);
  }
}
