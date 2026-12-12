import { Link, useLocation } from "react-router-dom";
import MainHeading from "../components/MainHeading";
import {
    CODING_TEST_QUESTIONS,
    TEST_QUESTIONS,
} from "../data/testQuestions";
import { TestResultState } from "../types/test";

const TestResultPage = () => {
    const location = useLocation();
    const result = location.state as TestResultState | null;

    if (!result) {
        return (
            <>
                <MainHeading
                    data={{
                        status: "not-loggedin",
                        items: [
                            { text: "Test", link_path: "/test" },
                        ],
                    }}
                />
                <main className="min-h-[calc(100vh-60px)] bg-black px-4 py-10 text-center">
                    <h1 className="text-3xl font-bold">No test result found</h1>
                    <Link
                        to="/test"
                        className="mt-6 inline-block rounded bg-orange-500 px-5 py-2 font-bold text-black"
                    >
                        Start Test
                    </Link>
                </main>
            </>
        );
    }

    return (
        <>
            <MainHeading
                data={{
                    status: "not-loggedin",
                    items: [
                        { text: "Test", link_path: "/test" },
                        {
                            text: "Problem List",
                            link_path: "/problemset",
                        },
                    ],
                }}
            />
            <main className="min-h-[calc(100vh-60px)] bg-black px-4 py-8">
                <div className="mx-auto max-w-4xl">
                    <section className="mb-6 rounded-lg border border-borders bg-gray-900 p-6">
                        <h1 className="text-3xl font-bold">Test Result</h1>
                        <p className="mt-3 text-xl">
                            Score:{" "}
                            <span className="font-bold text-orange-400">
                                {result.score}/{result.total}
                            </span>
                        </p>
                        <p className="mt-2 text-sm text-gray-400">
                            Submitted at{" "}
                            {new Date(result.submittedAt).toLocaleString()}
                            {result.autoSubmitted
                                ? " (automatically submitted when time expired)"
                                : ""}
                        </p>
                    </section>

                    <h2 className="mb-4 text-2xl font-bold">
                        Multiple Choice Results
                    </h2>
                    {TEST_QUESTIONS.map((question, index) => {
                        const selected = result.answers[question.id];
                        const correct = selected === question.answer;

                        return (
                            <section
                                key={question.id}
                                className="mb-4 rounded-lg border border-borders bg-gray-900 p-5"
                            >
                                <h3 className="font-semibold">
                                    {index + 1}. {question.prompt}
                                </h3>
                                <p
                                    className={`mt-3 font-bold ${
                                        correct
                                            ? "text-green-400"
                                            : "text-red-400"
                                    }`}
                                >
                                    {correct ? "Correct" : "Incorrect"}
                                </p>
                                <p className="mt-2 text-sm text-gray-300">
                                    Your answer:{" "}
                                    {selected || "No answer selected"}
                                </p>
                                {!correct && (
                                    <p className="mt-1 text-sm text-green-400">
                                        Correct answer: {question.answer}
                                    </p>
                                )}
                            </section>
                        );
                    })}

                    <h2 className="mb-4 mt-8 text-2xl font-bold">
                        Coding Results
                    </h2>
                    {CODING_TEST_QUESTIONS.map((question, index) => {
                        const passed =
                            result.codingResults[question.id] === "passed";

                        return (
                            <section
                                key={question.id}
                                className="mb-4 rounded-lg border border-borders bg-gray-900 p-5"
                            >
                                <h3 className="font-semibold">
                                    {index + 1}. {question.prompt}
                                </h3>
                                <p
                                    className={`mt-3 font-bold ${
                                        passed
                                            ? "text-green-400"
                                            : "text-red-400"
                                    }`}
                                >
                                    {passed ? "Tests passed" : "Tests failed"}
                                </p>
                                <pre className="mt-4 max-h-72 overflow-auto rounded border border-borders bg-black p-4 text-sm">
                                    <code>
                                        {result.codeAnswers[
                                            question.id
                                        ] || question.starterCode}
                                    </code>
                                </pre>
                            </section>
                        );
                    })}
                </div>
            </main>
        </>
    );
};

export default TestResultPage;
