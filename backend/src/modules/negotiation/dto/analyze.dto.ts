import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class AnalyzeNegotiationDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(5000)
  scenario: string;

  @IsString()
  @IsOptional()
  type?: 'saas' | 'salary' | 'vendor' | 'partnership' | 'generic';
}
