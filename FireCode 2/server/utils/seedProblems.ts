import "dotenv/config";
import dns from "dns";
import mongoose from "mongoose";
import ProblemModel from "../models/problem";

const problems = [
    {
        main: {
            id: 1,
            name: "two-sum",
            difficulty: "easy",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given an array of numbers and a target, return the indices of the two numbers whose sum equals the target.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["Array", "Hash Table"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function twoSum(numbers, target) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Use a map to remember each number and its index while scanning the array.",
        },
        test: [
            [[2, 7, 11, 15], 9, [0, 1]],
            [[3, 2, 4], 6, [1, 2]],
        ],
        function_name: "twoSum",
    },
    {
        main: {
            id: 2,
            name: "reverse-string",
            difficulty: "easy",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given a string, return a new string with its characters in reverse order.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["String"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function reverseString(text) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Split the string into characters, reverse the array, and join it.",
        },
        test: [
            ["hello", "olleh"],
            ["CodeForge", "egroFedoc"],
        ],
        function_name: "reverseString",
    },
    {
        main: {
            id: 3,
            name: "maximum-number",
            difficulty: "medium",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given an array of numbers, return the largest number. Return null when the array is empty.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["Array"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function maximumNumber(numbers) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Track the largest value seen so far while iterating through the array.",
        },
        test: [
            [[4, 2, 9, 1], 9],
            [[-3, -8, -1], -1],
            [[], null],
        ],
        function_name: "maximumNumber",
    },
    {
        main: {
            id: 4,
            name: "palindrome-check",
            difficulty: "easy",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given a string, return true if it reads the same forward and backward. Ignore letter casing.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["String"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function isPalindrome(text) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Normalize the text to lowercase and compare it with its reversed version.",
        },
        test: [
            ["Level", true],
            ["CodeForge", false],
            ["RaceCar", true],
        ],
        function_name: "isPalindrome",
    },
    {
        main: {
            id: 5,
            name: "fizz-buzz",
            difficulty: "easy",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Return an array from 1 to n. Replace multiples of 3 with Fizz, multiples of 5 with Buzz, and multiples of both with FizzBuzz.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["Array", "Math"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function fizzBuzz(n) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Check the divisible-by-15 case first, then divisible by 3 and 5.",
        },
        test: [
            [5, [1, 2, "Fizz", 4, "Buzz"]],
            [15, [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"]],
        ],
        function_name: "fizzBuzz",
    },
    {
        main: {
            id: 6,
            name: "count-vowels",
            difficulty: "easy",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given a string, return the number of vowels (a, e, i, o, u) in it. Ignore letter casing.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["String"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function countVowels(text) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Normalize the string and count characters included in a vowel set.",
        },
        test: [
            ["hello", 2],
            ["CodeForge", 4],
            ["rhythm", 0],
        ],
        function_name: "countVowels",
    },
    {
        main: {
            id: 7,
            name: "factorial",
            difficulty: "easy",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given a non-negative integer n, return n factorial. The factorial of 0 is 1.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["Math", "Recursion"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function factorial(n) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Multiply all integers from 1 through n, with 1 as the base result.",
        },
        test: [
            [0, 1],
            [5, 120],
            [7, 5040],
        ],
        function_name: "factorial",
    },
    {
        main: {
            id: 8,
            name: "valid-parentheses",
            difficulty: "medium",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given a string containing brackets, return true if every opening bracket has a matching closing bracket in the correct order.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["Stack", "String"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function validParentheses(text) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Push opening brackets onto a stack and match each closing bracket with the last opening one.",
        },
        test: [
            ["({[]})", true],
            ["([)]", false],
            ["()", true],
        ],
        function_name: "validParentheses",
    },
    {
        main: {
            id: 9,
            name: "merge-sorted-arrays",
            difficulty: "medium",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given two sorted arrays of numbers, return one sorted array containing all their values.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["Array", "Two Pointers"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function mergeSortedArrays(first, second) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Compare the next values from both arrays and append the smaller one.",
        },
        test: [
            [[1, 3, 5], [2, 4, 6], [1, 2, 3, 4, 5, 6]],
            [[1, 2], [3, 4], [1, 2, 3, 4]],
            [[], [7, 8], [7, 8]],
        ],
        function_name: "mergeSortedArrays",
    },
    {
        main: {
            id: 10,
            name: "first-unique-character",
            difficulty: "medium",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given a string, return the index of its first character that appears exactly once. Return -1 if none exists.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["String", "Hash Table"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function firstUniqueCharacter(text) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Count character frequencies, then scan the string to find the first count of one.",
        },
        test: [
            ["leetcode", 0],
            ["loveleetcode", 2],
            ["aabb", -1],
        ],
        function_name: "firstUniqueCharacter",
    },
    {
        main: {
            id: 11,
            name: "valid-anagram",
            difficulty: "medium",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given two strings, return true if one contains exactly the same characters as the other in any order.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["String", "Hash Table"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function validAnagram(first, second) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Count character frequencies in both strings and compare them.",
        },
        test: [
            ["anagram", "nagaram", true],
            ["rat", "car", false],
            ["listen", "silent", true],
        ],
        function_name: "validAnagram",
    },
    {
        main: {
            id: 12,
            name: "binary-search",
            difficulty: "medium",
            like_count: 0,
            dislike_count: 0,
            description_body:
                "Given a sorted array and a target, return the target's index or -1 if it is not present.",
            accept_count: 0,
            submission_count: 0,
            acceptance_rate_count: 0,
            discussion_count: 0,
            related_topics: ["Array", "Binary Search"],
            similar_questions: [],
            solution_count: 0,
            code_default_language: "javascript",
            code_body: {
                javascript:
                    "function binarySearch(numbers, target) {\n    // Write your solution here\n}",
            },
        },
        editorial: {
            editorial_body:
                "Keep a left and right boundary and inspect the middle value each iteration.",
        },
        test: [
            [[-1, 0, 3, 5, 9, 12], 9, 4],
            [[-1, 0, 3, 5, 9, 12], 2, -1],
            [[1, 3, 5], 1, 0],
        ],
        function_name: "binarySearch",
    },
];

const problemFormats: Record<
    string,
    {
        input_format: string;
        output_format: string;
        examples: {
            input: string;
            output: string;
            explanation: string;
        }[];
        constraints: string[];
    }
> = {
    "two-sum": {
        input_format:
            "An array of numbers `numbers` and a target number `target`.",
        output_format:
            "An array containing the indices of the two numbers that add up to `target`.",
        examples: [
            {
                input: "numbers = [2,7,11,15], target = 9",
                output: "[0,1]",
                explanation:
                    "numbers[0] + numbers[1] is 2 + 7 = 9, which equals the target.",
            },
        ],
        constraints: [
            "2 <= numbers.length <= 10^4",
            "Each input has exactly one valid solution.",
        ],
    },
    "reverse-string": {
        input_format: "A string `text`.",
        output_format: "A string with the characters in reverse order.",
        examples: [
            {
                input: 'text = "hello"',
                output: '"olleh"',
                explanation: "The characters are returned in reverse order.",
            },
        ],
        constraints: ["1 <= text.length <= 10^4"],
    },
    "maximum-number": {
        input_format: "An array of numbers `numbers`.",
        output_format:
            "The largest number in the array, or `null` when the array is empty.",
        examples: [
            {
                input: "numbers = [4,2,9,1]",
                output: "9",
                explanation: "9 is the largest value in the array.",
            },
        ],
        constraints: ["0 <= numbers.length <= 10^4"],
    },
    "palindrome-check": {
        input_format: "A string `text`.",
        output_format:
            "`true` if the string is a palindrome, otherwise `false`.",
        examples: [
            {
                input: 'text = "Level"',
                output: "true",
                explanation: "Level reads the same from left to right and right to left when casing is ignored.",
            },
        ],
        constraints: ["1 <= text.length <= 10^4"],
    },
    "fizz-buzz": {
        input_format: "A positive integer `n`.",
        output_format:
            "An array of values from 1 through `n`, with Fizz, Buzz, and FizzBuzz substitutions.",
        examples: [
            {
                input: "n = 5",
                output: '[1,2,"Fizz",4,"Buzz"]',
                explanation: "3 is replaced with Fizz and 5 is replaced with Buzz.",
            },
        ],
        constraints: ["1 <= n <= 10^4"],
    },
    "count-vowels": {
        input_format: "A string `text`.",
        output_format: "The number of vowels in `text`.",
        examples: [
            {
                input: 'text = "hello"',
                output: "2",
                explanation: "The vowels in hello are e and o.",
            },
        ],
        constraints: ["1 <= text.length <= 10^4"],
    },
    factorial: {
        input_format: "A non-negative integer `n`.",
        output_format: "The factorial of `n`.",
        examples: [
            {
                input: "n = 5",
                output: "120",
                explanation: "5 * 4 * 3 * 2 * 1 = 120.",
            },
        ],
        constraints: ["0 <= n <= 10"],
    },
    "valid-parentheses": {
        input_format: "A string `text` containing brackets.",
        output_format:
            "`true` if the brackets are valid, otherwise `false`.",
        examples: [
            {
                input: 'text = "({[]})"',
                output: "true",
                explanation: "Each opening bracket has a matching closing bracket in the correct order.",
            },
        ],
        constraints: ["1 <= text.length <= 10^4"],
    },
    "merge-sorted-arrays": {
        input_format:
            "Two sorted arrays of numbers: `first` and `second`.",
        output_format: "A sorted array containing all values from both inputs.",
        examples: [
            {
                input: "first = [1,3,5], second = [2,4,6]",
                output: "[1,2,3,4,5,6]",
                explanation: "The values are merged in ascending order.",
            },
        ],
        constraints: ["0 <= first.length + second.length <= 10^4"],
    },
    "first-unique-character": {
        input_format: "A string `text`.",
        output_format:
            "The index of the first character that appears once, or `-1`.",
        examples: [
            {
                input: 'text = "leetcode"',
                output: "0",
                explanation: "The character l appears once and is the first unique character.",
            },
        ],
        constraints: ["1 <= text.length <= 10^5"],
    },
    "valid-anagram": {
        input_format: "Two strings: `first` and `second`.",
        output_format:
            "`true` if the strings contain the same characters, otherwise `false`.",
        examples: [
            {
                input: 'first = "anagram", second = "nagaram"',
                output: "true",
                explanation: "Both strings contain the same characters with the same frequencies.",
            },
        ],
        constraints: ["1 <= first.length, second.length <= 10^4"],
    },
    "binary-search": {
        input_format:
            "A sorted array of numbers `numbers` and a target number `target`.",
        output_format:
            "The index of `target`, or `-1` if it is not present.",
        examples: [
            {
                input: "numbers = [-1,0,3,5,9,12], target = 9",
                output: "4",
                explanation: "The target 9 is located at index 4.",
            },
        ],
        constraints: [
            "1 <= numbers.length <= 10^4",
            "numbers is sorted in ascending order.",
        ],
    },
};

async function seedProblems(): Promise<void> {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
        throw new Error("MONGODB_URI is missing from server/.env");
    }

    const dnsServers = process.env.DNS_SERVERS?.split(",")
        .map((server) => server.trim())
        .filter(Boolean);

    if (dnsServers?.length) {
        dns.setServers(dnsServers);
    }

    await mongoose.connect(uri);

    for (const problem of problems) {
        const formats = problemFormats[problem.main.name];

        await ProblemModel.updateOne(
            { "main.name": problem.main.name },
            {
                $set: {
                    ...problem,
                    main: {
                        ...problem.main,
                        ...formats,
                    },
                },
            },
            { upsert: true }
        );
    }

    console.log(`Seeded ${problems.length} problems.`);
    await mongoose.disconnect();
}

seedProblems().catch(async (error) => {
    console.error("Problem seed failed:", error);
    await mongoose.disconnect();
    process.exitCode = 1;
});
