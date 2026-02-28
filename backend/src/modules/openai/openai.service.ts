import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';

@Injectable()
export class OpenAiService implements OnModuleInit {
  private openai: OpenAI;

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    
    if (!apiKey) {
      console.warn('⚠️  OPENAI_API_KEY not configured. AI analysis will use fallback responses.');
    }

    this.openai = new OpenAI({
      apiKey: apiKey || 'dummy-key',
    });
  }

  async analyze(prompt: string): Promise<string> {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');

    if (!apiKey) {
      return this.getFallbackAnalysis();
    }

    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      });

      return response.choices[0]?.message?.content || '';
    } catch (error: any) {
      console.error('OpenAI API Error:', error);
      
      // Check for specific error types and throw with meaningful message
      if (error.status === 429) {
        throw new Error('You exceeded your current quota, please check your plan and billing details.');
      }
      if (error.status === 401) {
        throw new Error('Invalid API key. Please check your OpenAI API key in the .env file.');
      }
      if (error.message?.includes('quota')) {
        throw new Error('You exceeded your current quota, please check your plan and billing details.');
      }
      
      throw new Error(`OpenAI API error: ${error.message || 'Unknown error occurred'}`);
    }
  }

  private getFallbackAnalysis(): string {
    return JSON.stringify({
      power: {
        title: 'Power Dynamics Analysis',
        content: '<p><strong>Leverage Assessment:</strong> Analyze who has more power in this negotiation based on alternatives and dependencies.</p><p><strong>BATNA Evaluation:</strong> Consider your best alternative if this deal falls through.</p><p><strong>Relationship Power:</strong> Evaluate the history and future potential of this relationship.</p>',
      },
      tactical: {
        title: 'Tactical Approach',
        content: '<p><strong>Strategy:</strong> Choose between collaborative, competitive, or compromise based on the situation.</p><p><strong>Opening:</strong> Start with understanding their position before presenting yours.</p><p><strong>Value Creation:</strong> Look for win-win opportunities that expand the pie.</p>',
      },
      script: {
        title: 'Script Suggestions',
        content: '<div style="background:#0a0a0f;border-radius:12px;padding:1rem;margin-top:1rem;border:1px solid #27272a"><h4 style="color:#f7c59f;font-size:0.9rem;text-transform:uppercase;margin-bottom:0.75rem">Opening</h4><p style="color:white;font-style:italic;line-height:1.7">Thank you for meeting. I would like to understand your priorities and concerns first before discussing specifics.</p></div><div style="background:#0a0a0f;border-radius:12px;padding:1rem;margin-top:1rem;border:1px solid #27272a"><h4 style="color:#f7c59f;font-size:0.9rem;text-transform:uppercase;margin-bottom:0.75rem">Value Proposition</h4><p style="color:white;font-style:italic;line-height:1.7">Based on what you have shared, here is how we can address your needs while achieving our goals.</p></div>',
      },
      risk: {
        title: 'Risk Warning',
        content: '<p><span style="color:#fbbf24">&#9888;</span> <strong>Pitfall:</strong> Revealing your bottom line too early can weaken your position.</p><p><span style="color:#fbbf24">&#9888;</span> <strong>Pitfall:</strong> Accepting the first offer often leaves value on the table.</p><p><span style="color:#ef4444">&#9888;</span> <strong>Red Flag:</strong> Watch for pressure tactics or artificial time constraints.</p>',
      },
      confidence: {
        percent: 70,
        factors: '<p><strong>Strengths:</strong> Clear understanding of your value proposition.</p><p><strong>Challenges:</strong> Need more information about their constraints.</p><p><strong>Boost Tips:</strong> Research their situation thoroughly before negotiating.</p>',
      },
    });
  }
}
