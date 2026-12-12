import React from "react";
import {
    act,
    render,
    screen,
    waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
    MemoryRouter,
    Route,
    Routes,
} from "react-router-dom";
import TestPage from "./pages/TestPage";
import TestResultPage from "./pages/TestResultPage";

jest.mock("./components/MainHeading", () => {
    return function MockMainHeading() {
        return null;
    };
});

jest.mock("./components/CameraProctor", () => {
    const React = require("react");

    return function MockCameraProctor({
        onReady,
    }: {
        onReady: (ready: boolean) => void;
    }) {
        React.useEffect(() => onReady(true), [onReady]);
        return null;
    };
});

test("renders test questions and enables submission after camera setup", async () => {
    render(
        <MemoryRouter initialEntries={["/test"]}>
            <Routes>
                <Route
                    path="/test"
                    element={<TestPage token={null} id={null} />}
                />
                <Route
                    path="/test-result"
                    element={<TestResultPage />}
                />
            </Routes>
        </MemoryRouter>
    );

    expect(
        screen.getByRole("heading", { name: "Proctored Test" })
    ).toBeInTheDocument();
    expect(
        screen.getByText(
            "1. Which JavaScript method adds an item to the end of an array?"
        )
    ).toBeInTheDocument();
    expect(
        screen.getAllByText(
            "1. Write a function named addNumbers that returns the sum of two numbers."
        ).length
    ).toBeGreaterThan(0);

    const submitButton = screen.getByRole("button", {
        name: "Submit Test",
    });

    await waitFor(() => expect(submitButton).toBeEnabled());
    await act(async () => {
        userEvent.click(submitButton);
    });

    expect(
        await screen.findByText(
            (_, element) =>
                element?.textContent === "Score: 0/5"
        )
    ).toBeInTheDocument();
});

test("automatically submits when the test duration expires", () => {
    jest.useFakeTimers();

    render(
        <MemoryRouter initialEntries={["/test"]}>
            <Routes>
                <Route
                    path="/test"
                    element={<TestPage token={null} id={null} />}
                />
                <Route
                    path="/test-result"
                    element={<TestResultPage />}
                />
            </Routes>
        </MemoryRouter>
    );

    act(() => {
        jest.advanceTimersByTime(10 * 60 * 1000);
    });

    expect(
        screen.getByText(/automatically submitted when time expired/)
    ).toBeInTheDocument();

    jest.useRealTimers();
});
