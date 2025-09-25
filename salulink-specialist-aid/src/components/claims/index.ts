class ClaimsComponent {
    private icd10Codes: string[];
    private treatments: string[];

    constructor() {
        this.icd10Codes = [];
        this.treatments = [];
    }

    public selectIcd10Code(code: string): void {
        this.icd10Codes.push(code);
    }

    public addTreatment(treatment: string): void {
        this.treatments.push(treatment);
    }

    public compileClaim(): object {
        return {
            icd10Codes: this.icd10Codes,
            treatments: this.treatments,
            date: new Date().toISOString(),
        };
    }
}

export default ClaimsComponent;