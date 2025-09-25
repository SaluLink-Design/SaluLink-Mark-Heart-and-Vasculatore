// src/services/evidence/index.ts

export class EvidenceService {
    private evidenceFiles: Array<{ fileName: string; tags: string[] }> = [];

    uploadEvidence(fileName: string, tags: string[]): void {
        this.evidenceFiles.push({ fileName, tags });
        console.log(`Uploaded evidence file: ${fileName} with tags: ${tags.join(', ')}`);
    }

    getEvidenceFiles(): Array<{ fileName: string; tags: string[] }> {
        return this.evidenceFiles;
    }

    tagEvidence(fileName: string, tags: string[]): void {
        const evidence = this.evidenceFiles.find(e => e.fileName === fileName);
        if (evidence) {
            evidence.tags.push(...tags);
            console.log(`Tagged evidence file: ${fileName} with tags: ${tags.join(', ')}`);
        } else {
            console.log(`Evidence file: ${fileName} not found.`);
        }
    }
}