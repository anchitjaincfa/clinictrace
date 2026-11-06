import type { Criterion, EvidenceStatus } from "./data";
export function evidenceConfidence(criteria:Criterion[]){const m={high:1,medium:.65,low:.3};return criteria.length?Math.round(criteria.reduce((s,x)=>s+m[x.confidence],0)/criteria.length*100):0}
export function statusFromScore(score:number,critical=false):EvidenceStatus{if(critical)return "concern";if(score>=80)return "verified";if(score>=45)return "concern";return "inconclusive"}
