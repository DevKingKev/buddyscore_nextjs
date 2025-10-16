"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Match, Player, Prediction } from "@/types/football";
import { mockMatches, mockPlayers, mockPredictions } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock } from "lucide-react";
import PredictionModal from "@/components/PredictionModal";
import { formatShortDate, formatShortTime } from "@/lib/dateUtils";

const UpcomingMatches = () => {
  const navigate = useRouter();
  const [matches] = useState<Match[]>(mockMatches);
  const [players] = useState<Player[]>(mockPlayers);
  const [predictions, setPredictions] = useState<Prediction[]>(mockPredictions);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [currentUser] = useState("John Doe");

  // Get upcoming matches
  const upcomingMatches = matches
    .filter((match) => match.status === "upcoming")
    .sort((a, b) => a.kickoff.getTime() - b.kickoff.getTime());

  const handlePrediction = (
    matchId: string,
    homeScore: number,
    awayScore: number
  ) => {
    const newPrediction: Prediction = {
      id: Math.random().toString(),
      matchId,
      userId: currentUser,
      homeScore,
      awayScore,
      timestamp: new Date(),
    };

    setPredictions((prev) => [...prev, newPrediction]);
    setSelectedMatch(null);
  };

  const getPredictionCount = (matchId: string) => {
    const matchPredictions = predictions.filter((p) => p.matchId === matchId);
    return `(${matchPredictions.length}/${players.length})`;
  };

  const hasUserPredicted = (matchId: string) => {
    return predictions.some(
      (p) => p.matchId === matchId && p.userId === currentUser
    );
  };

  const getMatchUrgency = (match: Match) => {
    if (match.status !== "upcoming") return null;

    const now = new Date();
    const timeDiff = match.kickoff.getTime() - now.getTime();
    const hoursUntilMatch = timeDiff / (1000 * 60 * 60);

    if (hoursUntilMatch < 24) {
      return "urgent";
    }
    return null;
  };

  const getTrafficLightStatus = (match: Match) => {
    const urgency = getMatchUrgency(match);
    const hasPrediction = hasUserPredicted(match.id);

    if (urgency === "urgent" && !hasPrediction) {
      return "orange";
    } else if (hasPrediction) {
      return "green";
    }
    return null;
  };

  const TrafficLight = ({ status }: { status: string | null }) => {
    if (!status) return null;

    const baseClasses = "w-3 h-3 rounded-full mr-2";

    if (status === "green") {
      return <div className={`${baseClasses} bg-green-500`}></div>;
    } else if (status === "orange") {
      return (
        <div className={`${baseClasses} bg-orange-500 animate-pulse`}></div>
      );
    }

    return null;
  };

  const UpcomingMatchCard = ({ match }: { match: Match }) => {
    const trafficLightStatus = getTrafficLightStatus(match);
    const hasPrediction = hasUserPredicted(match.id);

    return (
      <div
        className={`bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow duration-300 ${
          !hasPrediction
            ? "border-l-4 border-orange-400"
            : "border-l-4 border-green-400"
        }`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">
              {match.competition}
            </span>
            <span className="text-xs text-gray-500">
              {getPredictionCount(match.id)}
            </span>
          </div>
          <TrafficLight status={trafficLightStatus} />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <div className="text-center">
              <div className="text-lg mb-1">{match.homeFlag}</div>
              <div className="text-sm font-medium text-gray-800">
                {match.homeTeam}
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-600">
                {formatShortDate(match.kickoff)}{" "}
                {formatShortTime(match.kickoff)}
              </div>
            </div>

            <div className="text-center">
              <div className="text-lg mb-1">{match.awayFlag}</div>
              <div className="text-sm font-medium text-gray-800">
                {match.awayTeam}
              </div>
            </div>
          </div>

          <div className="ml-4">
            <button
              onClick={() => setSelectedMatch(match)}
              className={`px-3 py-1 rounded text-sm ${
                hasPrediction
                  ? "bg-green-100 text-green-700 hover:bg-green-200"
                  : "bg-blue-500 text-white hover:bg-blue-600"
              }`}>
              {hasPrediction ? "Predicted ✓" : "Predict"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button
            onClick={() => navigate.back()}
            variant="outline"
            size="sm"
            className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-4xl font-bold text-blue-900">Upcoming Matches</h1>
          <div className="ml-auto">
            <Button
              onClick={() => navigate.push("/tournament/1")}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
              <ArrowLeft className="h-4 w-4 rotate-180" />
              Go to Tournament
            </Button>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-gray-800">
                All Upcoming Matches ({upcomingMatches.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingMatches.length > 0 ? (
                <div className="space-y-4">
                  {upcomingMatches.map((match) => (
                    <UpcomingMatchCard key={match.id} match={match} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No upcoming matches scheduled.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Prediction Modal */}
      {selectedMatch && (
        <PredictionModal
          match={selectedMatch}
          onPredict={handlePrediction}
          onClose={() => setSelectedMatch(null)}
        />
      )}
    </div>
  );
};

export default UpcomingMatches;
