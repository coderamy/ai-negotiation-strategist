import { Injectable } from '@nestjs/common';
import { AnalyzeNegotiationDto } from './dto/analyze.dto';
import { AnalysisResult } from './entities/analysis-result.entity';
import { OpenAiService } from '../openai/openai.service';

@Injectable()
export class NegotiationService {
  constructor(private readonly openAiService: OpenAiService) {}

  async analyzeNegotiation(dto: AnalyzeNegotiationDto): Promise<AnalysisResult> {
    const { scenario, type } = dto;

    const prompt = this.buildPrompt(scenario, type);

    const response = await this.openAiService.analyze(prompt);

    return this.parseResponse(response);
  }

  private buildPrompt(scenario: string, type?: string): string {
    const systemPrompt = `You are my AI Negotiation Strategist.

Your goal:
- Analyze negotiation scenario
- Identify leverage points
- Prepare persuasive scripts
- Anticipate objections
- Design win-win outcome

Provide:
1. Power Dynamics Analysis
2. Tactical Approach
3. Script Suggestions
4. Risk Warning
5. Confidence Level

Think strategic, ethical, and outcome-focused.

Return the response as a JSON object with the following structure:
{
  "power": {
    "title": "Power Dynamics Analysis",
    "content": "Your analysis here (use <ul><li> for bullet points)"
  },
  "tactical": {
    "title": "Tactical Approach", 
    "content": "Your tactical recommendations (use <ul><li> for bullet points)"
  },
  "script": {
    "title": "Script Suggestions",
    "content": "Your script suggestions (use <div class='script-box'><h4>Title</h4><p>Script</p></div> for each script)"
  },
  "risk": {
    "title": "Risk Warning",
    "content": "Your risk analysis (use <ul><li> for bullet points)"
  },
  "confidence": {
    "percent": 0-100,
    "factors": "Your confidence factors (use <ul><li> for bullet points)"
  }
}`;

    const userPrompt = `Analyze this negotiation scenario:

Scenario: ${scenario}
Type: ${type || 'generic'}

Please provide a comprehensive analysis following the JSON structure above.`;

    return `${systemPrompt}\n\n${userPrompt}`;
  }

  private parseResponse(response: string): AnalysisResult {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          power: {
            title: parsed.power?.title || 'Power Dynamics Analysis',
            content: parsed.power?.content || '',
          },
          tactical: {
            title: parsed.tactical?.title || 'Tactical Approach',
            content: parsed.tactical?.content || '',
          },
          script: {
            title: parsed.script?.title || 'Script Suggestions',
            content: parsed.script?.content || '',
          },
          risk: {
            title: parsed.risk?.title || 'Risk Warning',
            content: parsed.risk?.content || '',
          },
          confidence: {
            percent: parsed.confidence?.percent || 50,
            factors: parsed.confidence?.factors || '',
          },
        };
      }
    } catch (e) {
      console.error('Failed to parse OpenAI response:', e);
    }

    return this.getFallbackResponse();
  }

  private getFallbackResponse(): AnalysisResult {
    return {
      power: {
        title: 'Power Dynamics Analysis',
        content: '<ul><li>Unable to analyze power dynamics at this time.</li></ul>',
      },
      tactical: {
        title: 'Tactical Approach',
        content: '<ul><li>Unable to provide tactical recommendations at this time.</li></ul>',
      },
      script: {
        title: 'Script Suggestions',
        content: '<ul><li>Unable to provide scripts at this time.</li></ul>',
      },
      risk: {
        title: 'Risk Warning',
        content: '<ul><li>Unable to analyze risks at this time.</li></ul>',
      },
      confidence: {
        percent: 50,
        factors: '<ul><li>Unable to assess confidence level.</li></ul>',
      },
    };
  }
}
