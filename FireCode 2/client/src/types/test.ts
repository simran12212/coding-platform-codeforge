export interface TestQuestion {
    id: number;
    prompt: string;
    options: string[];
    answer: string;
}

export interface CodingTestQuestion {
    id: number;
    prompt: string;
    functionName: string;
    starterCode: string;
    testCases: {
        args: unknown[];
        expected: unknown;
    }[];
}

export interface TestResultState {
    answers: Record<number, string>;
    codeAnswers: Record<number, string>;
    codingResults: Record<number, "passed" | "failed">;
    score: number;
    total: number;
    submittedAt: string;
    autoSubmitted: boolean;
}
