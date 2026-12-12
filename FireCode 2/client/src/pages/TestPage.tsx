import React, {
    useCallback,
    useEffect,
    useMemo,
    useState,
} from "react";
import { useNavigate } from "react-router-dom";
import CameraProctor from "../components/CameraProctor";
import MainHeading from "../components/MainHeading";
import {
    CODING_TEST_QUESTIONS,
    runCodingTest,
    TEST_QUESTIONS,
} from "../data/testQuestions";
import {
    CodingTestQuestion,
    TestResultState,
} from "../types/test";

const TEST_DURATION_SECONDS = 10 * 60;

const TestPage = ({
    token,
    id,
}: {
    token: string | null;
    id: string | null;
}) => {
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [codeAnswers, setCodeAnswers] = useState<
        Record<number, string>
    >({});
    const [codingResults, setCodingResults] = useState<
        Record<number, "passed" | "failed">
    >({});
    const [cameraReady, setCameraReady] = useState(false);
    const [isDisqualified, setIsDisqualified] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [remainingSeconds, setRemainingSeconds] = useState(
        TEST_DURATION_SECONDS
    );
    const navigate = useNavigate();

    const handleCameraReady = useCallback((ready: boolean) => {
        setCameraReady(ready);
    }, []);

    const handleDisqualified = useCallback(() => {
        setIsDisqualified(true);
        setCameraReady(false);
        setSubmitted(false);
    }, []);

    const score = useMemo(
        () =>
            TEST_QUESTIONS.filter(
                (question) => answers[question.id] === question.answer
            ).length +
            CODING_TEST_QUESTIONS.filter((question) =>
                runCodingTest(codeAnswers[question.id] || "", question)
            ).length,
        [answers, codeAnswers]
    );

    const runCodingQuestion = (question: CodingTestQuestion) => {
        const passed = runCodingTest(
            codeAnswers[question.id] || "",
            question
        );

        setCodingResults((current) => ({
            ...current,
            [question.id]: passed ? "passed" : "failed",
        }));
    };

    const submitTest = useCallback(
        (autoSubmitted = false) => {
            if (isDisqualified) return;

            if (!autoSubmitted && !cameraReady) {
                alert(
                    "Please allow camera access before submitting the test."
                );
                return;
            }

            const results: Record<number, "passed" | "failed"> = {};

            CODING_TEST_QUESTIONS.forEach((question) => {
                results[question.id] = runCodingTest(
                    codeAnswers[question.id] || "",
                    question
                )
                    ? "passed"
                    : "failed";
            });

            const finalScore =
                TEST_QUESTIONS.filter(
                    (question) =>
                        answers[question.id] === question.answer
                ).length +
                CODING_TEST_QUESTIONS.filter(
                    (question) =>
                        runCodingTest(
                            codeAnswers[question.id] || "",
                            question
                        )
                ).length;

            setCodingResults(results);
            setSubmitted(true);

            const result: TestResultState = {
                answers,
                codeAnswers,
                codingResults: results,
                score: finalScore,
                total:
                    TEST_QUESTIONS.length +
                    CODING_TEST_QUESTIONS.length,
                submittedAt: new Date().toISOString(),
                autoSubmitted,
            };

            navigate("/test-result", { state: result });
        },
        [answers, cameraReady, codeAnswers, isDisqualified, navigate]
    );

    useEffect(() => {
        if (submitted || isDisqualified) return;

        const timer = window.setInterval(() => {
            setRemainingSeconds((current) =>
                Math.max(0, current - 1)
            );
        }, 1000);

        return () => window.clearInterval(timer);
    }, [submitted, isDisqualified]);

    useEffect(() => {
        if (remainingSeconds === 0 && !submitted && !isDisqualified) {
            submitTest(true);
        }
    }, [
        remainingSeconds,
        submitted,
        isDisqualified,
        submitTest,
    ]);

    const formattedTime = `${Math.floor(
        remainingSeconds / 60
    )
        .toString()
        .padStart(2, "0")}:${(remainingSeconds % 60)
        .toString()
        .padStart(2, "0")}`;

    return (
        <>
            <MainHeading
                data={{
                    items: [
                        { text: "Problem List", link_path: "/problemset" },
                        { text: "Test", link_path: "/test" },
                    ],
                    username: token && id ? "Student" : "",
                    status: token && id ? "loggedin" : "not-loggedin",
                }}
            />

            <CameraProctor
                onReady={handleCameraReady}
                onDisqualified={handleDisqualified}
            />

            <main className="min-h-[calc(100vh-60px)] bg-black px-4 py-8">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-6 rounded-lg border border-borders bg-gray-900 p-6">
                        <h1 className="text-3xl font-bold">Proctored Test</h1>
                        <p className="mt-2 text-gray-300">
                            Keep one person visible in the camera frame. Switching
                            tabs or opening another browser tab will immediately
                            disqualify this attempt.
                        </p>
                    </div>

                    <div className="mb-6 flex items-center justify-between rounded-lg border border-borders bg-gray-900 p-4">
                        <span className="text-gray-300">Time remaining</span>
                        <span
                            className={`text-xl font-bold ${
                                remainingSeconds <= 60
                                    ? "text-red-400"
                                    : "text-orange-400"
                            }`}
                        >
                            {formattedTime}
                        </span>
                    </div>

                    {TEST_QUESTIONS.map((question, index) => (
                        <section
                            key={question.id}
                            className="mb-4 rounded-lg border border-borders bg-gray-900 p-6"
                        >
                            <h2 className="mb-4 font-semibold text-lg">
                                {index + 1}. {question.prompt}
                            </h2>

                            <div className="space-y-3">
                                {question.options.map((option) => (
                                    <label
                                        key={option}
                                        className="flex cursor-pointer items-center gap-3 rounded border border-borders p-3 hover:bg-gray-800"
                                    >
                                        <input
                                            type="radio"
                                            name={`question-${question.id}`}
                                            value={option}
                                            checked={
                                                answers[question.id] === option
                                            }
                                            disabled={
                                                isDisqualified || submitted
                                            }
                                            onChange={() =>
                                                setAnswers((current) => ({
                                                    ...current,
                                                    [question.id]: option,
                                                }))
                                            }
                                        />
                                        <span>{option}</span>
                                    </label>
                                ))}

                            </div>
                        </section>
                    ))}

                    <h2 className="mb-4 mt-8 text-2xl font-bold">
                        Coding Questions
                    </h2>

                    {CODING_TEST_QUESTIONS.map((question, index) => (
                        <section
                            key={question.id}
                            className="mb-4 rounded-lg border border-borders bg-gray-900 p-6"
                        >
                            <h3 className="mb-2 font-semibold text-lg">
                                {index + 1}. {question.prompt}
                            </h3>
                            <p className="mb-3 text-sm text-gray-400">
                                Implement the function and run the provided tests.
                            </p>

                            <textarea
                                value={
                                    codeAnswers[question.id] ||
                                    question.starterCode
                                }
                                onChange={(event) =>
                                    setCodeAnswers((current) => ({
                                        ...current,
                                        [question.id]: event.target.value,
                                    }))
                                }
                                disabled={isDisqualified || submitted}
                                spellCheck={false}
                                className="h-48 w-full rounded border border-borders bg-black p-4 font-mono text-sm text-white outline-none focus:border-orange-500"
                            />

                            <div className="mt-3 flex items-center gap-3">
                                <button
                                    type="button"
                                    onClick={() =>
                                        runCodingQuestion(question)
                                    }
                                    disabled={isDisqualified || submitted}
                                    className="rounded border border-orange-500 px-4 py-2 text-sm font-bold text-orange-400 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Run Tests
                                </button>

                                {codingResults[question.id] && (
                                    <span
                                        role="status"
                                        className={
                                            codingResults[question.id] ===
                                            "passed"
                                                ? "text-green-400"
                                                : "text-red-400"
                                        }
                                    >
                                        {codingResults[question.id] ===
                                        "passed"
                                            ? "Tests passed"
                                            : "Tests failed"}
                                    </span>
                                )}
                            </div>
                        </section>
                    ))}

                    <button
                        type="button"
                        onClick={() => submitTest(false)}
                        disabled={!cameraReady || isDisqualified || submitted}
                        className="w-full rounded bg-orange-500 px-5 py-3 font-bold text-black disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {submitted ? "Test Submitted" : "Submit Test"}
                    </button>

                    {submitted && (
                        <div
                            role="status"
                            className="mt-4 rounded-lg border border-green-500 bg-green-950 p-4 text-center"
                        >
                            Score: {score}/
                            {TEST_QUESTIONS.length +
                                CODING_TEST_QUESTIONS.length}
                        </div>
                    )}
                </div>
            </main>

            {isDisqualified && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90">
                    <div className="w-[90%] max-w-md rounded-xl border border-red-500 bg-gray-900 p-8 text-center">
                        <h2 className="text-3xl font-bold text-red-500">
                            Disqualified
                        </h2>
                        <p className="mt-4 text-gray-300">
                            This test attempt was ended because a proctoring rule
                            was violated.
                        </p>
                    </div>
                </div>
            )}
        </>
    );
};

export default TestPage;
