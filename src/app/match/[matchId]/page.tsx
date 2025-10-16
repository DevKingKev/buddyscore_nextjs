"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Clock, Trophy, Target, Lock } from "lucide-react";
import { Match, Prediction, Player } from "@/types/football";
import { mockMatches, mockPlayers, mockPredictions } from "@/data/mockData";
import { formatShortDate, formatShortTime } from "@/lib/dateUtils";
import { Button } from "@/components/ui/button";

interface MatchDetailsProps {
  matches?: Match[];
  predictions?: Prediction[];
  players?: Player[];
}

const MatchDetails: React.FC<MatchDetailsProps> = ({
  matches = mockMatches,
  predictions = mockPredictions,
  players = mockPlayers,
}) => {
  const { matchId } = useParams<{ matchId: string }>();
  const navigate = useRouter();
  const [predictionsClosed, setPredictionsClosed] = useState(true);

  const match = matches.find((m) => m.id === matchId);

  useEffect(() => {
    if (match) {
      const now = new Date();
      const oneHourBeforeKickoff = new Date(
        match.kickoff.getTime() - 60 * 60 * 1000
      );
      setPredictionsClosed(now >= oneHourBeforeKickoff);
    }
  }, [match]);

  if (!match) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Match not found
          </h1>
          <button
            onClick={() => navigate.push("/")}
            className="text-blue-600 hover:text-blue-800">
            Return to matches
          </button>
        </div>
      </div>
    );
  }

  const getMatchPredictions = () => {
    return predictions.filter((p) => p.matchId === match.id);
  };

  const calculatePredictionPoints = (prediction: Prediction) => {
    if (match.status !== "live" && match.status !== "finished") return 0;

    const exactScore =
      prediction.homeScore === match.homeScore &&
      prediction.awayScore === match.awayScore;
    const correctWinner =
      (prediction.homeScore > prediction.awayScore &&
        match.homeScore > match.awayScore) ||
      (prediction.homeScore < prediction.awayScore &&
        match.homeScore < match.awayScore) ||
      (prediction.homeScore === prediction.awayScore &&
        match.homeScore === match.awayScore);

    if (exactScore) return 3;
    if (correctWinner) return 1;
    return 0;
  };

  const getPlayerByUserId = (userId: string) => {
    return players.find((p) => p.name === userId);
  };

  const matchPredictions = getMatchPredictions();

  const getStatusColor = () => {
    switch (match.status) {
      case "live":
        return "bg-red-500";
      case "finished":
        return "bg-gray-500";
      default:
        return "bg-blue-500";
    }
  };

  const getStatusText = () => {
    switch (match.status) {
      case "live":
        return "LIVE";
      case "finished":
        return "FINAL";
      default:
        return formatShortTime(match.kickoff);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate.back()}
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <Button
            onClick={() => navigate.push("/tournament/1")}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
            <Trophy className="h-4 w-4" />
            Go to Tournament
          </Button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          {/* Match Header */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-yellow-500" />
                <span className="text-sm font-medium text-gray-600">
                  {match.competition}
                </span>
              </div>
              <div
                className={`px-3 py-1 rounded-full text-white text-xs font-bold ${getStatusColor()}`}>
                {getStatusText()}
              </div>
            </div>

            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl mb-2">{match.homeFlag}</div>
                <div className="font-semibold text-gray-800">
                  {match.homeTeam}
                </div>
              </div>

              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600">
                  {match.homeScore} - {match.awayScore}
                </div>
                {match.status === "live" && (
                  <div className="flex items-center justify-center gap-1 text-red-500 text-sm mt-1">
                    <Clock className="h-3 w-3" />
                    LIVE
                  </div>
                )}
              </div>

              <div className="text-center">
                <div className="text-3xl mb-2">{match.awayFlag}</div>
                <div className="font-semibold text-gray-800">
                  {match.awayTeam}
                </div>
              </div>
            </div>

            <div className="text-center text-sm text-gray-600 mt-2">
              {formatShortDate(match.kickoff)} •{" "}
              {formatShortTime(match.kickoff)}
            </div>
          </div>

          {/* Predictions Section */}
          {!predictionsClosed ? (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 text-center">
              <div className="flex items-center justify-center gap-2 text-amber-600 font-medium mb-2">
                <Lock className="h-5 w-5" />
                <span>Predictions Hidden</span>
              </div>
              <p className="text-amber-700 text-sm">
                Predictions will be revealed 1 hour before kickoff
              </p>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
                <Target className="h-5 w-5" />
                Predictions ({matchPredictions.length})
              </h3>

              {matchPredictions.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  No predictions made for this match
                </p>
              ) : (
                <div className="space-y-3">
                  {matchPredictions
                    .sort(
                      (a, b) =>
                        calculatePredictionPoints(b) -
                        calculatePredictionPoints(a)
                    )
                    .map((prediction) => {
                      const player = getPlayerByUserId(prediction.userId);
                      const points = calculatePredictionPoints(prediction);
                      const isExactScore = points === 3;
                      const isCorrectWinner = points === 1;

                      return (
                        <div
                          key={prediction.id}
                          className="border rounded-lg p-4 bg-white">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">
                                {player?.avatar || "👤"}
                              </span>
                              <div>
                                <button
                                  onClick={() =>
                                    navigate.push(`/user/${player?.id}`)
                                  }
                                  className="font-medium text-blue-600 hover:text-blue-800 transition-colors">
                                  {prediction.userId}
                                </button>
                                <div className="text-sm text-gray-600">
                                  Predicted: {prediction.homeScore} -{" "}
                                  {prediction.awayScore}
                                </div>
                              </div>
                            </div>

                            {(match.status === "live" ||
                              match.status === "finished") && (
                              <div className="text-right">
                                <div
                                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                                    isExactScore
                                      ? "bg-green-100 text-green-800"
                                      : isCorrectWinner
                                      ? "bg-blue-100 text-blue-800"
                                      : "bg-gray-100 text-gray-600"
                                  }`}>
                                  {isExactScore
                                    ? "Perfect! +3 pts"
                                    : isCorrectWinner
                                    ? "Winner! +1 pt"
                                    : "No points"}
                                </div>
                                {match.status === "live" && points > 0 && (
                                  <div className="text-xs text-gray-500 mt-1">
                                    Live scoring
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MatchDetails;
