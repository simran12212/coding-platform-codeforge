import {
    CodingTestQuestion,
    TestQuestion,
} from "../types/test";

export const TEST_QUESTIONS: TestQuestion[] = [
    {
        id: 1,
        prompt: "Which JavaScript method adds an item to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()",
    },
    {
        id: 2,
        prompt: "What does const create in JavaScript?",
        options: [
            "A block-scoped constant binding",
            "A global variable",
            "A function",
            "A class",
        ],
        answer: "A block-scoped constant binding",
    },
    {
        id: 3,
        prompt: "Which value is returned by typeof []?",
        options: ["array", "object", "list", "undefined"],
        answer: "object",
    },
];

export const CODING_TEST_QUESTIONS: CodingTestQuestion[] = [
    {
        id: 4,
        prompt:
            "Write a function named addNumbers that returns the sum of two numbers.",
        functionName: "addNumbers",
        starterCode:
            "function addNumbers(a, b) {\n    // Write your solution here\n}",
        testCases: [
            { args: [2, 3], expected: 5 },
            { args: [-4, 9], expected: 5 },
        ],
    },
    {
        id: 5,
        prompt:
            "Write a function named reverseText that returns a string with its characters in reverse order.",
        functionName: "reverseText",
        starterCode:
            "function reverseText(text) {\n    // Write your solution here\n}",
        testCases: [
            { args: ["hello"], expected: "olleh" },
            { args: ["CodeForge"], expected: "egroFedoc" },
        ],
    },
];

export const runCodingTest = (
    code: string,
    question: CodingTestQuestion
): boolean => {
    try {
        // eslint-disable-next-line no-new-func -- Execute only test-page user code.
        const createFunction = new Function(
            `${code}\nreturn ${question.functionName};`
        );
        const submittedFunction = createFunction() as (
            ...args: unknown[]
        ) => unknown;

        return question.testCases.every(({ args, expected }) => {
            const actual = submittedFunction(...args);
            return JSON.stringify(actual) === JSON.stringify(expected);
        });
    } catch {
        return false;
    }
};
