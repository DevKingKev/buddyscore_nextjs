"use client";
import React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Trophy, Target, Calendar, Award } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { mockPlayers, mockPredictions, mockMatches } from "@/data/mockData";
import { Player, Prediction, Match } from "@/types/football";
import WagerDisplay from "@/components/WagerDisplay";
import { formatShortDate, formatShortTime } from "@/lib/dateUtils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";

interface UserDetailsProps {
  players?: Player[];
  predictions?: Prediction[];
  matches?: Match[];
}

const UserDetails: React.FC<UserDetailsProps> = ({
  players = mockPlayers,
  predictions = mockPredictions,
  matches = mockMatches,
}) => {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useRouter();
  const { currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-2xl font-semibold text-blue-900">Loading...</div>
      </div>
    );
  }

  const player = players.find((p) => p.id === userId);
  const currentUserData = players.find((p) => p.email === currentUser);

  if (!player) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Player not found
          </h1>
          <button
            onClick={() => navigate.push("/")}
            className="text-blue-600 hover:text-blue-800">
            Return to leaderboard
          </button>
        </div>
      </div>
    );
  }

  const getUserPredictions = (userName: string) => {
    return predictions.filter((p) => p.userId === userName);
  };

  const calculatePoints = (prediction: Prediction) => {
    const match = matches.find((m) => m.id === prediction.matchId);
    if (!match || match.status !== "finished") return 0;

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

  const generateComparisonData = () => {
    const matchRounds = [
      "Match 1",
      "Match 2",
      "Match 3",
      "Match 4",
      "Match 5",
      "Current",
    ];

    const currentUserName = currentUserData?.name || "You";

    return matchRounds.map((match, index) => {
      const playerProgression = (player.points / 5) * (index + 1);
      const currentUserProgression = currentUserData
        ? (currentUserData.points / 5) * (index + 1)
        : 0;

      return {
        match,
        [player.name]: Math.round(playerProgression),
        [currentUserName]: Math.round(currentUserProgression),
      };
    });
  };

  const userPredictions = getUserPredictions(player.name);
  const comparisonData = generateComparisonData();

  // Calculate total points from all predictions
  const totalPointsEarned = userPredictions.reduce((total, prediction) => {
    return total + calculatePoints(prediction);
  }, 0);

  // Group predictions by status
  const finishedPredictions = userPredictions.filter((p) => {
    const match = matches.find((m) => m.id === p.matchId);
    return match && match.status === "finished";
  });

  const livePredictions = userPredictions.filter((p) => {
    const match = matches.find((m) => m.id === p.matchId);
    return match && match.status === "live";
  });

  const upcomingPredictions = userPredictions.filter((p) => {
    const match = matches.find((m) => m.id === p.matchId);
    return match && match.status === "upcoming";
  });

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

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl">{player.avatar}</span>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">
                    {player.name}
                  </h1>
                  <p className="text-gray-600">
                    Player Statistics & Predictions
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {totalPointsEarned}
                  </div>
                  <div className="text-sm text-gray-600">Total Points</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {player.correctPredictions}
                  </div>
                  <div className="text-sm text-gray-600">
                    Correct Predictions
                  </div>
                </div>
                <div className="bg-amber-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-amber-600">
                    {player.totalPredictions > 0
                      ? Math.round(
                          (player.correctPredictions /
                            player.totalPredictions) *
                            100
                        )
                      : 0}
                    %
                  </div>
                  <div className="text-sm text-gray-600">Accuracy</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg text-center">
                  <div className="text-3xl font-bold text-purple-600">
                    {userPredictions.length}
                  </div>
                  <div className="text-sm text-gray-600">Total Predictions</div>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                  <Trophy className="h-6 w-6 text-yellow-500" />
                  Progress Comparison vs {currentUserData?.name || "You"}
                </h2>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={comparisonData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        className="opacity-30"
                      />
                      <XAxis
                        dataKey="match"
                        tick={{ fontSize: 12 }}
                        className="text-gray-600"
                      />
                      <YAxis
                        tick={{ fontSize: 12 }}
                        className="text-gray-600"
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey={player.name}
                        stroke="#3B82F6"
                        strokeWidth={3}
                        dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "#3B82F6" }}
                      />
                      <Line
                        type="monotone"
                        dataKey={currentUserData?.name || "You"}
                        stroke="#EF4444"
                        strokeWidth={3}
                        dot={{ fill: "#EF4444", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "#EF4444" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center gap-2">
                  <Target className="h-6 w-6" />
                  All Predictions ({userPredictions.length})
                </h3>

                {userPredictions.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">
                    No predictions made yet
                  </p>
                ) : (
                  <div className="space-y-6">
                    {finishedPredictions.length > 0 && (
                      <div>
                        <h4 className="text-lg font-medium text-gray-700 mb-4 flex items-center gap-2">
                          <Award className="h-5 w-5 text-green-600" />
                          Finished Matches ({finishedPredictions.length})
                        </h4>
                        <div className="space-y-3">
                          {finishedPredictions.map((prediction) => {
                            const match = matches.find(
                              (m) => m.id === prediction.matchId
                            );
                            if (!match) return null;

                            const points = calculatePoints(prediction);
                            const isCorrect = points > 0;

                            return (
                              <div
                                key={prediction.id}
                                className="border rounded-lg p-4 bg-gray-50">
                                <div className="flex items-center justify-between mb-3">
                                  <button
                                    onClick={() =>
                                      navigate.push(`/match/${match.id}`)
                                    }
                                    className="flex items-center gap-3 hover:text-blue-600 transition-colors">
                                    <span className="text-2xl">
                                      {match.homeFlag}
                                    </span>
                                    <span className="font-medium text-lg">
                                      {match.homeTeam}
                                    </span>
                                    <span className="text-gray-500 font-medium">
                                      vs
                                    </span>
                                    <span className="font-medium text-lg">
                                      {match.awayTeam}
                                    </span>
                                    <span className="text-2xl">
                                      {match.awayFlag}
                                    </span>
                                  </button>
                                  <div
                                    className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-1 ${
                                      points === 3
                                        ? "bg-green-100 text-green-800"
                                        : points === 1
                                        ? "bg-yellow-100 text-yellow-800"
                                        : "bg-red-100 text-red-800"
                                    }`}>
                                    {points === 3
                                      ? "🎯 Perfect Match!"
                                      : points === 1
                                      ? "👍 Correct Winner!"
                                      : "❌ Incorrect"}
                                    <span className="ml-2 font-bold">
                                      +{points} pts
                                    </span>
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div className="bg-blue-50 p-3 rounded">
                                    <div className="font-medium text-blue-800 mb-1">
                                      Your Prediction
                                    </div>
                                    <div className="text-2xl font-bold text-blue-600">
                                      {prediction.homeScore} -{" "}
                                      {prediction.awayScore}
                                    </div>
                                  </div>
                                  <div className="bg-green-50 p-3 rounded">
                                    <div className="font-medium text-green-800 mb-1">
                                      Final Result
                                    </div>
                                    <div className="text-2xl font-bold text-green-600">
                                      {match.homeScore} - {match.awayScore}
                                    </div>
                                  </div>
                                </div>

                                <div className="flex items-center justify-between mt-3 text-sm text-gray-600">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    Predicted:{" "}
                                    {formatShortDate(
                                      new Date(prediction.timestamp)
                                    )}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    {match.competition}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {livePredictions.length > 0 && (
                      <div>
                        <h4 className="text-lg font-medium text-gray-700 mb-4 flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                          Live Matches ({livePredictions.length})
                        </h4>
                        <div className="space-y-3">
                          {livePredictions.map((prediction) => {
                            const match = matches.find(
                              (m) => m.id === prediction.matchId
                            );
                            if (!match) return null;

                            return (
                              <div
                                key={prediction.id}
                                className="border rounded-lg p-4 bg-red-50 border-red-200">
                                <div className="flex items-center justify-between mb-3">
                                  <button
                                    onClick={() =>
                                      navigate.push(`/match/${match.id}`)
                                    }
                                    className="flex items-center gap-3 hover:text-blue-600 transition-colors">
                                    <span className="text-2xl">
                                      {match.homeFlag}
                                    </span>
                                    <span className="font-medium text-lg">
                                      {match.homeTeam}
                                    </span>
                                    <span className="text-gray-500 font-medium">
                                      vs
                                    </span>
                                    <span className="font-medium text-lg">
                                      {match.awayTeam}
                                    </span>
                                    <span className="text-2xl">
                                      {match.awayFlag}
                                    </span>
                                  </button>
                                  <div className="px-3 py-1 rounded-full text-xs font-bold bg-red-500 text-white">
                                    LIVE
                                  </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div className="bg-blue-50 p-3 rounded">
                                    <div className="font-medium text-blue-800 mb-1">
                                      Your Prediction
                                    </div>
                                    <div className="text-2xl font-bold text-blue-600">
                                      {prediction.homeScore} -{" "}
                                      {prediction.awayScore}
                                    </div>
                                  </div>
                                  <div className="bg-orange-50 p-3 rounded">
                                    <div className="font-medium text-orange-800 mb-1">
                                      Current Score
                                    </div>
                                    <div className="text-2xl font-bold text-orange-600">
                                      {match.homeScore} - {match.awayScore}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {upcomingPredictions.length > 0 && (
                      <div>
                        <h4 className="text-lg font-medium text-gray-700 mb-4 flex items-center gap-2">
                          <Target className="h-5 w-5 text-blue-600" />
                          Upcoming Matches ({upcomingPredictions.length})
                        </h4>
                        <div className="space-y-3">
                          {upcomingPredictions.map((prediction) => {
                            const match = matches.find(
                              (m) => m.id === prediction.matchId
                            );
                            if (!match) return null;

                            return (
                              <div
                                key={prediction.id}
                                className="border rounded-lg p-4 bg-blue-50 border-blue-200">
                                <div className="flex items-center justify-between mb-3">
                                  <button
                                    onClick={() =>
                                      navigate.push(`/match/${match.id}`)
                                    }
                                    className="flex items-center gap-3 hover:text-blue-600 transition-colors">
                                    <span className="text-2xl">
                                      {match.homeFlag}
                                    </span>
                                    <span className="font-medium text-lg">
                                      {match.homeTeam}
                                    </span>
                                    <span className="text-gray-500 font-medium">
                                      vs
                                    </span>
                                    <span className="font-medium text-lg">
                                      {match.awayTeam}
                                    </span>
                                    <span className="text-2xl">
                                      {match.awayFlag}
                                    </span>
                                  </button>
                                  <div className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    {formatShortTime(match.kickoff)}
                                  </div>
                                </div>

                                <div className="bg-white p-3 rounded border">
                                  <div className="font-medium text-gray-800 mb-1">
                                    Your Prediction
                                  </div>
                                  <div className="text-2xl font-bold text-blue-600">
                                    {prediction.homeScore} -{" "}
                                    {prediction.awayScore}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar with Wagers */}
          <div>
            <WagerDisplay
              wagers={player.wagers || []}
              playerName={player.name}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
