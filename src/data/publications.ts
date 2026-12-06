
export interface Publication{ title:string; authors:string[]; venue?:string; year?:number; doi?:string; bibtex?:string; orcid?:string; status:"published"|"in-preparation"; }
// No publications exist yet. Do not fabricate entries, DOIs or venues.
export const publications: Publication[] = [];
