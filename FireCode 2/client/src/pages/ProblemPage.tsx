
import React, {
    SetStateAction,
    useEffect,
    useRef,
    useState,
} from "react";

import ReactCodeMirror from "@uiw/react-codemirror";
import { loadLanguage } from "@uiw/codemirror-extensions-langs";
import { tokyoNight } from "@uiw/codemirror-theme-tokyo-night";
import axios, { AxiosError } from "axios";

import ProblemNavbar from "../components/ProblemNavbar";
import ProblemDescription from "../components/ProblemDescription";
import Editorial from "../components/Editorial";
import MainHeading from "../components/MainHeading";
import Submissions from "../components/Submissions";
import Loading from "../components/Loading";

import { useNavigate, useParams } from "react-router-dom";
import { API_URL } from "../App";

const ProblemPage = ({
    data,
    token,
    id,
}: {
    data?: ProblemPageData;
    token: string | null;
    id: string | null;
}) => {
    const [username, setUsername] = useState<string>("");
    const [initCode, setInitCode] = useState<string>("");
    const [code, setCode] = useState<string>("");

    const explanationRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);

    const [isSubmitLoading, setIsSubmitLoading] = useState(false);
    const [editorial, setEditorial] = useState("");

    const [problemDescriptionData, setProblemDescriptionData] =
        useState<DescriptionData>();

    const [submissionData, setSubmissionData] =
        useState<Submission[]>();

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isAiOpen, setIsAiOpen] = useState(false);
    const [aiResponse, setAiResponse] = useState("");

    const navigate = useNavigate();
    const { name } = useParams();

    const activeNavOption = data?.activeNavOption || "description";

    const askAi = () => {
        setIsAiOpen(true);

        if (!code.trim()) {
            setAiResponse(
                "Write a solution in the editor first. Then I can review your approach and point out possible issues."
            );
            return;
        }

        const hints: string[] = [];
        const functionName =
            initCode.match(/function\s+([A-Za-z_$][\w$]*)/)?.[1] ||
            "";

        if (!code.includes("return")) {
            hints.push(
                "Your function does not appear to return a value. Make sure the result is returned."
            );
        }

        if (code.includes("TODO") || code.includes("Write your solution")) {
            hints.push(
                "The starter comment is still present. Replace it with your implementation."
            );
        }

        if (functionName && !code.includes(functionName)) {
            hints.push(
                "Check that your function name matches the problem's required function name."
            );
        }

        if (hints.length === 0) {
            hints.push(
                "Your code has a return statement and appears to define the required function. Review edge cases, validate the input, and run the submission tests."
            );
        }

        setAiResponse(hints.join(" "));
    };

    const handleSlider = (
        event: React.MouseEvent<HTMLDivElement>
    ) => {
        const mouseX = event.clientX;
        const newWidth = mouseX - 8;

        if (explanationRef.current) {
            explanationRef.current.style.width = newWidth + "px";
        }
    };

    const submitCode = () => {
        if (!id || !name) {
            console.log("ID or problem name not found.");
            return;
        }

        setIsSubmitLoading(true);

        axios
            .post(
                `${API_URL}/api/problem/submit/${name}`,
                {
                    code,
                    id,
                    problem_name: name,
                }
            )
            .then(({ data }) => {
                setIsSubmitted(true);
                setSubmissionData(data);

                navigate(`/problem/${name}/submissions`);
            })
            .catch((error) => {
                console.error("Code submission error:", error);
                setIsSubmitted(true);
            })
            .finally(() => {
                setIsSubmitLoading(false);
            });
    };

    useEffect(() => {
        if (!name) return;

        axios
            .post(`${API_URL}/api/problem/${name}`, { id })
            .then(({ data }) => {
                if (!data.main) return;

                setProblemDescriptionData(
                    data.main as unknown as SetStateAction<
                        DescriptionData | undefined
                    >
                );

                if (
                    data.main.code_body &&
                    data.main.code_body.javascript
                ) {
                    setInitCode(data.main.code_body.javascript);
                }
            })
            .catch((error) => {
                console.error("Problem loading error:", error);
            });

        if (token && id) {
            axios
                .get(`${API_URL}/api/accounts/id/${id}`, {
                    headers: {
                        Authorization: token,
                    },
                })
                .then(({ data }) => {
                    setUsername(data.username);
                })
                .catch((error: AxiosError) => {
                    console.error("Account loading error:", error);
                    navigate("/sorry");
                });

            axios
                .post(
                    `${API_URL}/api/problem/submissions/${name}`,
                    { id }
                )
                .then(({ data }) => {
                    if (data.length > 0) {
                        setCode(data[0].code_body);
                    }

                    setSubmissionData(data);
                })
                .catch((error) => {
                    console.error("Submissions loading error:", error);
                });
        }
    }, [name, id, token, navigate]);

    useEffect(() => {
        if (
            activeNavOption === "description" ||
            !name
        ) {
            return;
        }

        axios
            .get(
                `${API_URL}/api/problem/${name}/${activeNavOption}`
            )
            .then(({ data }) => {
                if (
                    activeNavOption === "editorial" &&
                    data.editorial_body
                ) {
                    setEditorial(data.editorial_body);
                }
            })
            .catch((error) => {
                console.error("Editorial loading error:", error);
            });
    }, [activeNavOption, name]);

    return (
        <>
            <MainHeading
                data={{
                    items: [
                        {
                            text: "Problem List",
                            link_path: "/problemset",
                        },
                    ],
                    username,
                }}
            />

            <div className="h-[calc(100vh-60px)] overflow-hidden bg-black">
                <div
                    id="cont"
                    className="relative flex flex-row h-[calc(100vh-60px)] w-full mt-[8px]"
                >
                    <div
                        id="explanation"
                        className="h-[calc(100%-16px)] bg-black border border-borders ml-[8px] rounded-lg w-[50%] overflow-hidden"
                        ref={explanationRef}
                    >
                        <div className="relative w-full bg-black h-[50px] rounded-t-lg overflow-hidden border-b border-borders box-content">
                            {name && (
                                <ProblemNavbar
                                    data={{
                                        problem_name: name,
                                        nav_option_name: activeNavOption,
                                    }}
                                />
                            )}
                        </div>

                        <div className="description-body relative w-full h-[calc(100%-50px)] overflow-y-auto bg-black">

                            {problemDescriptionData &&
                            activeNavOption === "description" ? (
                                <ProblemDescription
                                    data={problemDescriptionData}
                                />
                            ) : activeNavOption === "description" ? (
                                <Loading For="pDescription" />
                            ) : null}

                            {activeNavOption === "editorial" &&
                            editorial !== "" ? (
                                <Editorial data={editorial} />
                            ) : activeNavOption === "editorial" ? (
                                <Loading For="pEditorial" />
                            ) : null}

                            {activeNavOption === "submissions" &&
                                submissionData !== undefined && (
                                    <Submissions
                                        data={{
                                            submissions_list: submissionData,
                                            is_submitted: isSubmitted,
                                        }}
                                    />
                                )}
                        </div>
                    </div>

                    <div
                        id="slider"
                        className="w-[8px] h-[calc(100%-16px)] rounded-lg hover:bg-blue-800 hover:cursor-col-resize transition active:bg-blue-800 active:cursor-col-resize"
                        onDrag={handleSlider}
                        ref={sliderRef}
                        draggable="true"
                    ></div>

                    <div className="flex flex-col h-[calc(100%-16px)] min-w-[calc(20%-8px)] mr-[8px] flex-grow">

                        <div className="min-h-0 flex-grow min-w-full mr-[8px] mb-[8px] rounded-lg overflow-hidden bg-black border border-borders">

                            <div className="h-[50px] bg-black relative border-b border-borders">
                                <div className="inline-block relative w-fit h-fit rounded-md ml-[13px] top-[8px] px-[6px] py-[6px] text-text_2 text-[14px] select-none">
                                    javascript
                                </div>
                            </div>

                            <ReactCodeMirror
                                value={
                                    code === "" || code == null
                                        ? initCode || ""
                                        : code || ""
                                }
                                extensions={[
                                    loadLanguage("javascript")!,
                                ]}
                                theme={tokyoNight}
                                editable={true}
                                onChange={(value) => {
                                    setCode(value);
                                }}
                                width="100%"
                                height="100%"
                            />
                        </div>

                        <div
                            id="console"
                            className="flex justify-end items-center gap-2 bg-black w-full h-[50px] rounded-lg overflow-hidden border border-borders"
                        >
                            <button
                                type="button"
                                onClick={askAi}
                                className="w-fit rounded border border-orange-500 px-[16px] py-[4px] text-[14px] font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
                            >
                                Ask AI
                            </button>
                            <button
                                type="button"
                                disabled={isSubmitLoading}
                                className={`w-fit rounded mr-[11px] px-[20px] py-[4px] text-[14px] font-bold transition ${
                                    isSubmitLoading
                                        ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                                        : "bg-green-500 text-black hover:bg-green-600"
                                }`}
                                onClick={submitCode}
                            >
                                {isSubmitLoading
                                    ? "Submitting..."
                                    : "Submit"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {isAiOpen && (
                <div className="fixed bottom-[70px] right-[24px] z-[110] w-[min(420px,calc(100%-48px))] rounded-lg border border-orange-500 bg-gray-900 p-5 text-white shadow-xl">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-orange-400">
                            Ask AI
                        </h2>
                        <button
                            type="button"
                            onClick={() => setIsAiOpen(false)}
                            className="text-xl text-gray-400 hover:text-white"
                            aria-label="Close AI hints"
                        >
                            ×
                        </button>
                    </div>
                    <p className="text-sm leading-6 text-gray-200">
                        {aiResponse}
                    </p>
                </div>
            )}

        </>
    );
};

export default ProblemPage;
