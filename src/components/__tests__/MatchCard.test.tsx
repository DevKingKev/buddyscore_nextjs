import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";

// Mock Next.js router
const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
    replace: vi.fn(),
  }),
}));

// Create a simple test component for demonstration
const TestMatchCard = ({
  match,
  onPredict,
  hasPrediction,
}: {
  match: {
    id: string;
    homeTeam: string;
    awayTeam: string;
    date: string;
    status: string;
  };
  onPredict: () => void;
  hasPrediction: boolean;
}) => (
  <div data-testid="match-card">
    <h3>
      {match.homeTeam} vs {match.awayTeam}
    </h3>
    <p>Date: {match.date}</p>
    <p>Status: {match.status}</p>
    <button onClick={onPredict} data-testid="prediction-btn">
      {hasPrediction ? "Update Prediction" : "Make Prediction"}
    </button>
  </div>
);

describe("TestMatchCard Component", () => {
  const mockMatch = {
    id: "1",
    homeTeam: "England",
    awayTeam: "Germany", 
    date: "2024-01-15",
    status: "upcoming",
  };

  const mockOnPredict = vi.fn();

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("should render match information correctly", () => {
    render(
      <TestMatchCard
        match={mockMatch}
        onPredict={mockOnPredict}
        hasPrediction={false}
      />
    );

    expect(screen.getByText("England vs Germany")).toBeInTheDocument();
    expect(screen.getByText("Date: 2024-01-15")).toBeInTheDocument();
    expect(screen.getByText("Status: upcoming")).toBeInTheDocument();
  });

  it("should call onPredict when prediction button is clicked", () => {
    render(
      <TestMatchCard
        match={mockMatch}
        onPredict={mockOnPredict}
        hasPrediction={false}
      />
    );

    const predictionBtn = screen.getByTestId("prediction-btn");
    fireEvent.click(predictionBtn);

    expect(mockOnPredict).toHaveBeenCalled();
  });

  it("should show different button text based on hasPrediction prop", () => {
    const { rerender } = render(
      <TestMatchCard
        match={mockMatch}
        onPredict={mockOnPredict}
        hasPrediction={false}
      />
    );

    expect(screen.getByText("Make Prediction")).toBeInTheDocument();

    rerender(
      <TestMatchCard
        match={mockMatch}
        onPredict={mockOnPredict}
        hasPrediction={true}
      />
    );

    expect(screen.getByText("Update Prediction")).toBeInTheDocument();
  });

  it("should be accessible", () => {
    render(
      <TestMatchCard
        match={mockMatch}
        onPredict={mockOnPredict}
        hasPrediction={false}
      />
    );

    const matchCard = screen.getByTestId("match-card");
    expect(matchCard).toBeInTheDocument();

    // Check that button is present and accessible
    expect(
      screen.getByRole("button", { name: /prediction/i })
    ).toBeInTheDocument();
  });
});
