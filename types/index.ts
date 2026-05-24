export type Severity = "critical" | "high" | "medium" | "low";
export type TestType = "unit" | "integration" | "edge" | "security";

export interface UnitTest {
  id: string;
  title: string;
  description: string;
  code: string;
  framework: string;
  category: string;
  severity: Severity;
}

export interface IntegrationTest {
  id: string;
  title: string;
  description: string;
  endpoint?: string;
  method?: string;
  steps: string[];
  expectedResult: string;
  severity: Severity;
}

export interface EdgeCase {
  id: string;
  title: string;
  scenario: string;
  input: string;
  expectedBehavior: string;
  riskLevel: Severity;
  category: string;
}

export interface SecurityTest {
  id: string;
  title: string;
  vulnerability: string;
  owasp?: string;
  testApproach: string;
  payload?: string;
  expectedDefense: string;
  severity: Severity;
}

export interface CoverageAnalysis {
  totalTests: number;
  unitCount: number;
  integrationCount: number;
  edgeCount: number;
  securityCount: number;
  coverageScore: number;
  riskAreas: string[];
  suggestions: string[];
}

export interface GeneratedTestSuite {
  id: string;
  requirement: string;
  generatedAt: string;
  unitTests: UnitTest[];
  integrationTests: IntegrationTest[];
  edgeCases: EdgeCase[];
  securityTests: SecurityTest[];
  coverageAnalysis: CoverageAnalysis;
}

export interface GenerateRequest {
  requirement: string;
  framework?: string;
  projectType?: string;
}

export interface GenerateResponse {
  success: boolean;
  data?: GeneratedTestSuite;
  error?: string;
}

export interface ExportRequest {
  suite: GeneratedTestSuite;
  format: "markdown" | "json" | "jest";
}
