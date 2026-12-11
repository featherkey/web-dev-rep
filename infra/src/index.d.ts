interface ValidationResult {
    isValid: boolean;
    errorMessage?: string;
}
export declare function validateEmail(email: string): ValidationResult;
export declare function validatePassword(password: string): ValidationResult;
export declare function saveCreds(email: string, remember: boolean): void;
export declare function loadCreds(): string;
export declare const checkCreds: (email: string, password: string) => boolean;
export {};
//# sourceMappingURL=index.d.ts.map