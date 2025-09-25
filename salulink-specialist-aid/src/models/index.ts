// src/models/index.ts

export interface Condition {
    id: string;
    name: string;
    description: string;
}

export interface Treatment {
    id: string;
    name: string;
    details: string;
}

export interface Claim {
    id: string;
    conditionId: string;
    treatmentId: string;
    evidence: string[];
    status: 'pending' | 'approved' | 'denied';
}