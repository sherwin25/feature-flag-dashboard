export type TargetingRule = {
  id: string;
  attribute: string;
  operator: "equals" | "contains" | "in";
  value: string;
};

export type Environment = "development" | "staging" | "production";

export type FeatureFlag = {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  rolloutPercentage: number;
  environment: Environment;
  targetingRules: TargetingRule[];
  createdAt: string;
  updatedAt: string;
};
