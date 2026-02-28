export class AnalysisResult {
  power: {
    title: string;
    content: string;
  };
  tactical: {
    title: string;
    content: string;
  };
  script: {
    title: string;
    content: string;
  };
  risk: {
    title: string;
    content: string;
  };
  confidence: {
    percent: number;
    factors: string;
  };
}
