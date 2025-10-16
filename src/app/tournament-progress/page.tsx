"use client";
import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trophy, Users } from "lucide-react";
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
import { Slider } from "@/components/ui/slider";
import { Player } from "@/types/football";
import { mockMatches, mockPlayers, mockPredictions } from "@/data/mockData";
import { Button } from "@/components/ui/button";

const TournamentProgress = () => {
  const navigate = useRouter();
  const [currentMatchIndex, setCurrentMatchIndex] = useState(5); // Start at "Current" (index 5)

  const finishedMatches = mockMatches.filter(
    (match) => match.status === "finished"
  );
  const maxMatches = Math.max(finishedMatches.length, 5); // Ensure we have at least 5 matches for demo

  const handleBackNavigation = () => {
    navigate.back();
  };

  const generateProgressData = () => {
    const matches = [];
    for (let i = 0; i <= maxMatches; i++) {
      if (i === 0) {
        matches.push("Start");
      } else if (i === maxMatches) {
        matches.push("Current");
      } else {
        matches.push(`Match ${i}`);
      }
    }

    return matches.map((match, index) => {
      const dataPoint: Record<string, string | number> = { match };

      mockPlayers.forEach((player) => {
        // Calculate progressive points based on predictions up to this match
        let totalPoints = 0;

        if (index <= currentMatchIndex) {
          mockPredictions.forEach((prediction) => {
            const predictionMatch = mockMatches.find(
              (m) => m.id === prediction.matchId
            );
            if (
              predictionMatch &&
              predictionMatch.status === "finished" &&
              prediction.userId === player.name
            ) {
              const matchIndex = mockMatches.indexOf(predictionMatch);
              if (matchIndex < index) {
                const exactScore =
                  prediction.homeScore === predictionMatch.homeScore &&
                  prediction.awayScore === predictionMatch.awayScore;
                const correctWinner =
                  (prediction.homeScore > prediction.awayScore &&
                    predictionMatch.homeScore > predictionMatch.awayScore) ||
                  (prediction.homeScore < prediction.awayScore &&
                    predictionMatch.homeScore < predictionMatch.awayScore) ||
                  (prediction.homeScore === prediction.awayScore &&
                    predictionMatch.homeScore === predictionMatch.awayScore);

                if (exactScore) {
                  totalPoints += 3;
                } else if (correctWinner) {
                  totalPoints += 1;
                }
              }
            }
          });
        }

        dataPoint[player.name] = totalPoints;
      });

      return dataPoint;
    });
  };

  const progressData = useMemo(() => {
    const fullData = generateProgressData();
    // Only show data up to the current match index
    return fullData.slice(0, currentMatchIndex + 1);
  }, [currentMatchIndex]);

  const colors = ["#3B82F6", "#EF4444", "#10B981", "#F59E0B", "#8B5CF6"];

  const handleSliderChange = (value: number[]) => {
    setCurrentMatchIndex(value[0]);
  };

  const getCurrentMatchLabel = () => {
    if (currentMatchIndex === 0) return "Tournament Start";
    if (currentMatchIndex === maxMatches) return "Current Progress";
    return `After Match ${currentMatchIndex}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleBackNavigation}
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

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-3 mb-6">
            <Trophy className="h-6 w-6 text-yellow-500" />
            <h1 className="text-2xl font-bold text-gray-800">
              Tournament Progress
            </h1>
          </div>

          {/* Current Position Indicator */}
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-blue-600">
                Viewing Progress:
              </span>
              <span className="text-lg font-bold text-blue-800">
                {getCurrentMatchLabel()}
              </span>
            </div>

            {/* Interactive Slider */}
            <div className="px-2">
              <Slider
                value={[currentMatchIndex]}
                onValueChange={handleSliderChange}
                max={maxMatches}
                min={0}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Start</span>
                <span>Match 1</span>
                <span>Match 2</span>
                <span>Match 3</span>
                <span>Match 4</span>
                <span>Current</span>
              </div>
            </div>
          </div>

          {/* Progress Chart */}
          <div className="h-96 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={progressData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis
                  dataKey="match"
                  tick={{ fontSize: 12 }}
                  className="text-gray-600"
                />
                <YAxis tick={{ fontSize: 12 }} className="text-gray-600" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  }}
                />
                <Legend />
                {mockPlayers.map((player, index) => (
                  <Line
                    key={player.id}
                    type="monotone"
                    dataKey={player.name}
                    stroke={colors[index % colors.length]}
                    strokeWidth={3}
                    dot={{
                      fill: colors[index % colors.length],
                      strokeWidth: 2,
                      r: 4,
                    }}
                    activeDot={{ r: 6, stroke: colors[index % colors.length] }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Current Standings at Selected Point */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Users className="h-5 w-5" />
              Standings at {getCurrentMatchLabel()}
            </h3>
            <div className="space-y-2">
              {mockPlayers
                .map((player) => {
                  const currentData = progressData[currentMatchIndex];
                  const points = currentData
                    ? (currentData[player.name] as number)
                    : 0;
                  return {
                    ...player,
                    points,
                  };
                })
                .sort((a, b) => b.points - a.points)
                .map((player, index) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          index === 0
                            ? "bg-yellow-100 text-yellow-800"
                            : index === 1
                            ? "bg-gray-100 text-gray-800"
                            : index === 2
                            ? "bg-orange-100 text-orange-800"
                            : "bg-blue-100 text-blue-800"
                        }`}>
                        {index + 1}
                      </div>
                      <span className="text-2xl">{player.avatar}</span>
                      <button
                        onClick={() => navigate.push(`/user/${player.id}`)}
                        className="font-medium text-blue-600 hover:text-blue-800 transition-colors">
                        {player.name}
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-800">
                        {player.points}
                      </div>
                      <div className="text-sm text-gray-500">points</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TournamentProgress;
