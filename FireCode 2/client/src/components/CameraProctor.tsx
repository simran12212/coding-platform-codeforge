
import React, { useEffect, useRef, useState } from "react";
import {
    FaceDetector,
    FilesetResolver,
} from "@mediapipe/tasks-vision";

interface CameraProctorProps {
    onReady: (ready: boolean) => void;
    onDisqualified: () => void;
}

const MAX_VIOLATIONS = 4;
const ABSENCE_GRACE_MS = 5000;

const CameraProctor: React.FC<CameraProctorProps> = ({
    onReady,
    onDisqualified,
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);

    const [violations, setViolations] = useState(0);
    const [status, setStatus] = useState("Requesting camera permission...");
    const [cameraActive, setCameraActive] = useState(false);
    const [starting, setStarting] = useState(false);

    // Camera box position
    const [position, setPosition] = useState({ x: 16, y: 16 });
    const dragOffset = useRef({ x: 0, y: 0 });
    const dragging = useRef(false);

    const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
        if (e.target instanceof HTMLElement &&
            e.target.closest("button")) return;

        const rect = panelRef.current?.getBoundingClientRect();
        if (!rect) return;

        dragging.current = true;

        dragOffset.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        };

        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handleDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragging.current) return;

        const panel = panelRef.current;
        if (!panel) return;

        const maxX = window.innerWidth - panel.offsetWidth;
        const maxY = window.innerHeight - panel.offsetHeight;

        setPosition({
            x: Math.max(
                0,
                Math.min(e.clientX - dragOffset.current.x, maxX)
            ),
            y: Math.max(
                0,
                Math.min(e.clientY - dragOffset.current.y, maxY)
            ),
        });
    };

    const handleDragEnd = () => {
        dragging.current = false;
    };

    useEffect(() => {
        let stream: MediaStream | null = null;
        let detector: FaceDetector | null = null;
        let animationId = 0;
        let stopped = false;
        let disqualified = false;

        let absentSince: number | null = null;
        let countedThisAbsence = false;
        let lastVideoTime = -1;
        let currentViolations = 0;
        let hasSeenFace = false;
        let cameraReady = false;

        const disqualify = (reason: string) => {
            if (disqualified) return;

            disqualified = true;
            setStatus(reason);
            onReady(false);
            onDisqualified();
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                disqualify("Disqualified: Tab switching is not allowed.");
            }
        };

        const startCamera = async () => {
            if (starting) return;

            setStarting(true);
            setStatus("Requesting camera permission...");

            try {
                if (!navigator.mediaDevices?.getUserMedia) {
                    throw new Error(
                        "Camera requires HTTPS or localhost."
                    );
                }

                stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: "user" },
                    audio: false,
                });

                if (stopped || !videoRef.current) {
                    stream.getTracks().forEach(track => track.stop());
                    return;
                }

                videoRef.current.srcObject = stream;
                await videoRef.current.play();

                setCameraActive(true);
                setStatus("Loading face detection...");

                const vision = await FilesetResolver.forVisionTasks(
                    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
                );

                if (stopped) return;

                detector = await FaceDetector.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath:
                            "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
                    },
                    runningMode: "VIDEO",
                    minDetectionConfidence: 0.6,
                });

                if (stopped) return;

                setStatus("Camera active. Looking for one person...");

                const detect = () => {
                    if (stopped || disqualified) return;

                    const video = videoRef.current;

                    if (
                        !video ||
                        !detector ||
                        video.readyState < 2 ||
                        video.currentTime === lastVideoTime
                    ) {
                        animationId = requestAnimationFrame(detect);
                        return;
                    }

                    lastVideoTime = video.currentTime;

                    const result = detector.detectForVideo(
                        video,
                        performance.now()
                    );

                    const detectedFaces = result.detections.length;

                    if (detectedFaces > 1) {
                        disqualify(
                            "Disqualified: Only one person may be in the frame."
                        );
                        return;
                    }

                    const facePresent = detectedFaces === 1;
                    const now = Date.now();

                    if (facePresent) {
                        hasSeenFace = true;
                        absentSince = null;
                        countedThisAbsence = false;

                        if (!cameraReady) {
                            cameraReady = true;
                            onReady(true);
                        }

                        setStatus("Face detected. Keep solving!");
                    } else if (hasSeenFace) {
                        if (absentSince === null) {
                            absentSince = now;
                            setStatus("Warning: Face not detected.");
                        }

                        if (
                            now - absentSince >= ABSENCE_GRACE_MS &&
                            !countedThisAbsence
                        ) {
                            countedThisAbsence = true;
                            currentViolations++;

                            setViolations(currentViolations);

                            if (currentViolations > MAX_VIOLATIONS) {
                                disqualify(
                                    "Disqualified: Violation limit exceeded."
                                );
                                return;
                            }

                            setStatus(
                                `Violation ${currentViolations}/5. Return to camera.`
                            );
                        }
                    }

                    animationId = requestAnimationFrame(detect);
                };

                detect();

            } catch (error) {
                console.error("Camera error:", error);

                setCameraActive(false);
                setStatus(
                    "Camera permission denied or camera unavailable. Please retry."
                );

                onReady(false);
            } finally {
                setStarting(false);
            }
        };

        // Automatically request camera permission on mount
        startCamera();
        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        return () => {
            stopped = true;
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
            cancelAnimationFrame(animationId);
            detector?.close();

            stream?.getTracks().forEach(track => track.stop());

            onReady(false);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [onReady, onDisqualified]);

    return (
        <div
            ref={panelRef}
            className="fixed z-50 w-64 rounded-lg border border-orange-500 bg-gray-900 p-3 text-white shadow-xl"
            style={{
                left: position.x,
                top: position.y,
                touchAction: "none",
                cursor: dragging.current ? "grabbing" : "default",
            }}
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            onPointerCancel={handleDragEnd}
        >
            {/* Drag handle */}
            <div className="mb-2 flex items-center justify-between cursor-grab select-none rounded bg-gray-800 p-2">
                <span className="font-bold text-sm">
                CodeForge Proctor
                </span>

                <span
                    className={`rounded px-2 py-1 text-xs ${
                        cameraActive ? "bg-green-700" : "bg-red-700"
                    }`}
                >
                    {cameraActive ? "Camera ON" : "Camera OFF"}
                </span>
            </div>

            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full rounded-md bg-black"
            />

            <p className="mt-2 text-xs">{status}</p>

            <p className="mt-2 text-sm font-semibold text-orange-400">
                Violations: {violations}/5
            </p>

            <p className="mt-1 text-xs text-gray-400">
                More than 4 violations will disqualify you.
            </p>

            {!cameraActive && (
                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    disabled={starting}
                    className="mt-3 w-full rounded bg-orange-500 px-3 py-2 text-sm font-bold text-black disabled:opacity-50"
                >
                    {starting ? "Starting Camera..." : "Retry Camera"}
                </button>
            )}
        </div>
    );
};

export default CameraProctor;
