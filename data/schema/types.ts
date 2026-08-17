/**
 * UK Trade Union Ancestry - Data Model Types
 * Defines nodes, lineage transitions, and bibliographic citations.
 */

export type LineageEventType =
  | 'AMALGAMATION'              // Mutual fusion creating a new entity
  | 'TRANSFER_OF_ENGAGEMENTS'  // Absorption of one union into another
  | 'NAME_CHANGE'              // Organizational rebrand/renaming
  | 'FEDERATION_FORMATION'     // Confederation of independent bodies
  | 'SECESSION_BREAKAWAY'      // Split or departure of a faction/branch
  | 'DISSOLUTION';             // Formal winding up without successor

export type ComplexityTier =
  | 'Tier 1 (Mega-Amalgamation)'
  | 'Tier 2 (Sectoral Lineage)'
  | 'Tier 3 (Specialist / Direct)';

export type ResearchStatus =
  | 'Not Started'
  | 'In Progress'
  | 'Completed'
  | 'Verified';

export interface SourceCitation {
  source_id: string;
  author: string;
  title: string;
  volume?: string | number | null;
  year?: number | string | null;
  pages?: string | null;
  publisher?: string | null;
  url?: string | null;
  notes?: string | null;
}

export interface UnionNode {
  id: string;
  canonical_name: string;
  short_name?: string | null;
  other_names?: string[];
  founded_year: number;
  founded_date?: string | null;
  dissolved_year?: number | null;
  dissolved_date?: string | null;
  fate?: string | null;
  is_current_tuc_affiliate: boolean;
  co_registration_number?: string | null;
  mrc_warwick_ref?: string | null;
  sector: string[];
  headquarters_historical?: string | null;
  summary?: string | null;
  source_ids?: string[];
}

export interface LineageEvent {
  event_id: string;
  event_type: LineageEventType;
  year: number;
  exact_date?: string | null;
  source_union_ids: string[];
  target_union_id: string;
  statutory_basis?: string | null;
  description: string;
  source_ids?: string[];
}

export interface UnionAncestryDataset {
  affiliate_id: string;
  canonical_name: string;
  short_name?: string | null;
  nodes: UnionNode[];
  events: LineageEvent[];
  sources: SourceCitation[];
}

export interface MasterAffiliateEntry {
  id: string;
  name: string;
  short_name: string;
  founded_year: number;
  co_number: string | null;
  headquarters: string;
  sector_primary: string;
  all_sectors: string[];
  complexity_tier: ComplexityTier;
  research_status: ResearchStatus;
  key_roots_summary: string;
  estimated_predecessor_count: number;
}

export interface MasterAffiliateDirectory {
  last_updated: string;
  total_affiliates: number;
  affiliates: MasterAffiliateEntry[];
}
