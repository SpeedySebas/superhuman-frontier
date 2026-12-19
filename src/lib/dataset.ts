import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

export type ProofTier = 'direct_h2h' | 'mathematical_proof' | 'statistical_extrapolation';
export type CategoryGroup =
  | 'Core Games'
  | 'Perceptual & Forensic'
  | 'Subjective & Creative'
  | 'Scientific Discovery';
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

export const GROUP_META: Record<CategoryGroup, { label: string; short: string }> = {
  'Core Games': { label: 'Games', short: 'Games' },
  'Perceptual & Forensic': { label: 'Sound & Fakes', short: 'Sound & Fakes' },
  'Subjective & Creative': { label: 'Writing, Art & Debate', short: 'Creative & Debate' },
  'Scientific Discovery': { label: 'Science', short: 'Science' }
};

export function formatAsOfDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (!year || !month || !day || !months[month - 1]) return isoDate;
  return `${months[month - 1]} ${day}, ${year}`;
}

export const BOTTLENECK_LABELS: Record<Bottleneck, string> = {
  'Inference Latency': 'Too slow in real time',
  'Modality Gaps': 'Vision or physical gaps',
  'Compute Budget': 'Too expensive to search/train',
  'Verification Ceiling': 'Hard to verify or score'
};

export const PROOF_TIER_META: Record<
  ProofTier,
  { short: string; label: string; tierNumber: string; description: string }
> = {
  direct_h2h: {
    short: 'Head-to-head',
    label: 'Tier 1: Beat the champ head-to-head',
    tierNumber: 'Tier 1',
    description:
      'Beat the reigning world #1 or a championship field in fair regulated matches.'
  },
  mathematical_proof: {
    short: 'Math solve',
    label: 'Tier 2: Solved the math',
    tierNumber: 'Tier 2',
    description:
      'Formally solved or proven close enough to optimal play that its mistakes stay strictly below human error rates.'
  },
  statistical_extrapolation: {
    short: 'Stats (>95%)',
    label: 'Tier 3: Overwhelming ladder/study stats',
    tierNumber: 'Tier 3',
    description:
      'Sustained #1 ranked ladder dominance, controlled studies, or near-ceiling perceptual benchmarks proving >95% odds of strictly exceeding world #1 (or the human perceptual ceiling).'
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
    category_id: `${categoryId} - ${categoryName}`
  });
  return `${REPO_URL}/issues/new?${params.toString()}`;
}
