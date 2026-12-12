import React, { useState } from "react";
import { convertMarkdownToHtml } from "../ts/utils/utils";
import { changeCase, kebabToSpacedPascal } from "../ts/utils/string";
import StarIcon from "./StarIcon";

const ProblemDescription = ({ data }: { data: DescriptionData }) => {
    const [isStarred, setIsStarred] = useState<boolean>(
        data.is_starred || false
    );
    const [likeStatus, setLikeStatus] = useState<string>(
        data.like_status || "none"
    );
    return (
        <>
            {Object.keys(data).length !== 0 && (
                <div>
                    <h1 className="font-bold mt-[36px] ml-[26px] text-[22px]">
                        <span id="problem-id">{data.id}</span>.{" "}
                        {kebabToSpacedPascal(data.name)}
                    </h1>
                    <div className="flex flex-row ml-[26px] mt-[20px] select-none">
                        <div
                            className={`${
                                data.difficulty === "easy"
                                    ? "text-green-500"
                                    : data.difficulty === "medium"
                                    ? "text-orange-500"
                                    : "text-red-600"
                            }`}
                        >
                            {changeCase(data.difficulty, "pascal")}
                        </div>
                        <div
                            className={`ml-[20px] text-[20px] mt-[-1px]  ${
                                data.status === "solved"
                                    ? "problem-solved"
                                    : data.status === "none"
                                    ? "problem-not-solved"
                                    : "problem-attempted"
                            }`}
                        >
                            {data.status === "solved" ? (
                                <i
                                    className="bi bi-check-circle"
                                    style={{ color: "#22c55e" }}
                                ></i>
                            ) : data.status === "attempted" ? (
                                <i
                                    className="bi bi-x-circle"
                                    style={{ color: "#f97316" }}
                                ></i>
                            ) : (
                                ""
                            )}
                        </div>
                        <div id="like-count" className="ml-[20px] mt-[-2px]">
                            <span
                                className="text-[#808080] text-[20px] cursor-pointer mr-[5px]"
                                onClick={() =>
                                    likeStatus === "disliked" ||
                                    likeStatus === "none"
                                        ? setLikeStatus("liked")
                                        : setLikeStatus("none")
                                }
                            >
                                {likeStatus === "liked" ? (
                                    <i className="bi bi-hand-thumbs-up-fill text-green-600"></i>
                                ) : (
                                    <i className="bi bi-hand-thumbs-up"></i>
                                )}
                            </span>
                            {data.like_count !== undefined && (
                                <span className="text-[#808080] text-[14px]">
                                    {data.like_count}
                                </span>
                            )}
                        </div>
                        <div id="dislike-count" className="ml-[20px] mt-[-1px]">
                            <span
                                className="text-[#808080] text-[20px] cursor-pointer mr-[5px]"
                                onClick={() =>
                                    likeStatus === "liked" ||
                                    likeStatus === "none"
                                        ? setLikeStatus("disliked")
                                        : setLikeStatus("none")
                                }
                            >
                                {likeStatus === "disliked" ? (
                                    <i className="bi bi-hand-thumbs-down-fill text-red-600"></i>
                                ) : (
                                    <i className="bi bi-hand-thumbs-down"></i>
                                )}
                            </span>
                            {data.dislike_count !== undefined && (
                                <span className="text-[#808080] text-[14px]">
                                    {data.dislike_count}
                                </span>
                            )}
                        </div>
                        <div
                            className={`ml-[30px] mt-[-3px] relative cursor-pointer transition ${
                                isStarred ? "starred" : "not-starred"
                            }`}
                            onClick={() => setIsStarred(!isStarred)}
                        >
                            <StarIcon
                                data={{
                                    is_filled: isStarred,
                                    width: "22px",
                                    height: "22px",
                                }}
                            />
                        </div>
                    </div>
                    <div
                        id="description-body"
                        className="mt-[36px] ml-[26px] text-[14px]"
                        dangerouslySetInnerHTML={{
                            __html: convertMarkdownToHtml(
                                data.description_body
                            ),
                        }}
                    ></div>
                    {(data.input_format || data.output_format) && (
                        <div className="mt-[36px] ml-[26px] mr-[26px] text-[14px]">
                            {data.input_format && (
                                <section className="mb-[24px]">
                                    <h2 className="mb-[10px] text-[20px] font-bold">
                                        Input Format
                                    </h2>
                                    <div
                                        className="rounded border border-borders bg-[#252525] px-[16px] py-[12px]"
                                        dangerouslySetInnerHTML={{
                                            __html: convertMarkdownToHtml(
                                                data.input_format
                                            ),
                                        }}
                                    />
                                </section>
                            )}
                            {data.output_format && (
                                <section className="mb-[36px]">
                                    <h2 className="mb-[10px] text-[20px] font-bold">
                                        Output Format
                                    </h2>
                                    <div
                                        className="rounded border border-borders bg-[#252525] px-[16px] py-[12px]"
                                        dangerouslySetInnerHTML={{
                                            __html: convertMarkdownToHtml(
                                                data.output_format
                                            ),
                                        }}
                                    />
                                </section>
                            )}
                        </div>
                    )}
                    {data.examples && data.examples.length > 0 && (
                        <div className="mt-[36px] ml-[26px] mr-[26px]">
                            {data.examples.map((example, index) => (
                                <section
                                    key={index}
                                    className="mb-[32px]"
                                >
                                    <h2 className="mb-[12px] text-[20px] font-bold">
                                        Example {index + 1}
                                    </h2>
                                    <div className="rounded border border-borders bg-[#252525] px-[16px] py-[14px] text-[14px]">
                                        <p className="mb-[10px]">
                                            <strong>Input:</strong>{" "}
                                            <code>{example.input}</code>
                                        </p>
                                        <p className="mb-[10px]">
                                            <strong>Output:</strong>{" "}
                                            <code>{example.output}</code>
                                        </p>
                                        {example.explanation && (
                                            <p>
                                                <strong>Explanation:</strong>{" "}
                                                {example.explanation}
                                            </p>
                                        )}
                                    </div>
                                </section>
                            ))}
                        </div>
                    )}
                    {data.constraints && data.constraints.length > 0 && (
                        <section className="mt-[36px] ml-[26px] mr-[26px] mb-[36px]">
                            <h2 className="mb-[12px] text-[20px] font-bold">
                                Constraints
                            </h2>
                            <ul className="list-disc pl-[20px] text-[14px]">
                                {data.constraints.map((constraint, index) => (
                                    <li key={index} className="mb-[8px]">
                                        <code>{constraint}</code>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>
            )}
        </>
    );
};

export default ProblemDescription;
