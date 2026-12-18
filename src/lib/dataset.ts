import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

export type ProofTier = 'direct_h2h' | 'mathematical_proof' | 'statistical_extrapolation';
export type CategoryGroup = 'Core Games' | 'Perceptual & Forensic' | 'Subjective & Creative';
export type Bottleneck =
  | 'Inference Latency'
  | 'Modality Gaps'
  | 'Compute Budget'
  | 'Verification Ceiling';

export interface Citation {
  label: string;
  url: string;
}

export interface CarveOut {
  text: string;
  fallen_id?: string | null;
}

export interface ClosestChallenger {
  name: string;
  achievement: string;
  why_falls_short: string;
}

export interface BaseCategory {
  id: string;
  canonical_number: number;
  slug: string;
  name: string;
  group: CategoryGroup;
  status: 'fallen' | 'contested' | 'unsolved';
  scope_definition: string;
  flagship_examples: string[];
  citations?: Citation[];
}

export interface FallenCategory extends BaseCategory {
  status: 'fallen';
  year_fallen: string;
  decisive_year: number;
  flagship_agent: string;
  proof_tier: ProofTier;
  proof_tiers: ProofTier[];
  evidence_summary: string;
  adjacent_unsolved_id: string;
  adjacent_unsolved_note: string;
}

export interface UnsolvedCategory extends BaseCategory {
  status: 'unsolved';
  explicit_carve_outs: CarveOut[];
  closest_challenger: ClosestChallenger;
  bottlenecks: Bottleneck[];
  threat_level: 'high' | 'medium' | 'low';
}

export type Category = FallenCategory | UnsolvedCategory;

export interface Dataset {
  version: string;
  as_of: string;
  summary: {
    total: number;
    fallen: number;
    unsolved: number;
    contested: number;
  };
  categories: Category[];
}

export const REPO_URL = 'https://github.com/SpeedySebas/superhuman-frontier';
export const SITE_URL = 'https://speedysebas.github.io/superhuman-frontier';

export const PROOF_TIER_META: Record<
  ProofTier,
  { short: string; label: string; tierNumber: string; description: string }
> = {
  direct_h2h: {
    short: 'Direct H2H',
    label: 'Tier 1 · Direct H2H',
    tierNumber: 'Tier 1',
    description: 'Defeated the reigning world #1 or world championship field in a regulated, fair match.'
  },
  mathematical_proof: {
    short: 'Mathematical Proof',
    label: 'Tier 2 · Mathematical',
    tierNumber: 'Tier 2',
    description:
      'Formally weakly/strongly solved or proven near-Nash optimal with exploitability below human error.'
  },
  statistical_extrapolation: {
    short: 'Statistical (>95%)',
    label: 'Tier 3 · Statistical (>95%)',
    tierNumber: 'Tier 3',
    description:
      'Overwhelming Elo/ladder dominance or large-sample controlled evidence proving >95% probability of matching or beating world #1.'
  }
};

export function loadDataset(): Dataset {
  const filePath = path.resolve(process.cwd(), 'data', 'categories.yaml');
  const raw = fs.readFileSync(filePath, 'utf8');
  return yaml.load(raw) as Dataset;
}

export function readRootMarkdown(filename: string): string {
  const filePath = path.resolve(process.cwd(), filename);
  return fs.readFileSync(filePath, 'utf8');
}

export function withBase(base: string, route: string): string {
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const cleanRoute = route.startsWith('/') ? route : `/${route}`;
  return `${cleanBase}${cleanRoute}` || '/';
}

export function buildChallengeIssueUrl(
  template: 'submit-knockout.yml' | 'submit-challenger.yml' | 'dispute-verdict.yml',
  categoryId: string,
  categoryName: string
): string {
  const prefix =
    template === 'submit-knockout.yml'
      ? '[Knockout]'
      : template === 'submit-challenger.yml'
        ? '[Challenger]'
        : '[Dispute]';
  const params = new URLSearchParams({
    template,
    title: `${prefix} ${categoryId}: ${categoryName}`,
    category_id: `${categoryId} — ${categoryName}`
  });
  return `${REPO_URL}/issues/new?${params.toString()}`;
}

