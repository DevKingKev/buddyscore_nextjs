"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Match, Player, Prediction } from "@/types/football";
import { mockMatches, mockPlayers, mockPredictions } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { formatShortDate } from "@/lib/dateUtils";

const PreviousResults = () => {
  const navigate = useRouter();
  const [matches] = useState<Match[]>(mockMatches);
  const [players] = useState<Player[]>(mockPlayers);
  const [predictions] = useState<Prediction[]>(mockPredictions);
  const [currentUser] = useState("John Doe");

  // Get all finished matches
  const finishedMatches = matches
    .filter((match) => match.status === "finished")
    .sort((a, b) => b.kickoff.getTime() - a.kickoff.getTime());

  const getPredictionCount = (matchId: string) => {
    const matchPredictions = predictions.filter((p) => p.matchId === matchId);
    return `(${matchPredictions.length}/${players.length})`;
  };

  const hasUserPredicted = (matchId: string) => {
    return predictions.some(
      (p) => p.matchId === matchId && p.userId === currentUser
    );
  };

  const getTrafficLightStatus = (match: Match) => {
    const hasPrediction = hasUserPredicted(match.id);

    if (match.status === "finished" && !hasPrediction) {
      return "red";
    }
    return null;
  };

  const TrafficLight = ({ status }: { status: string | null }) => {
    if (!status) return null;

    const baseClasses = "w-3 h-3 rounded-full mr-2";

    if (status === "red") {
      return (
        <div className="flex items-center">
          <div className={`${baseClasses} bg-red-500`}></div>
          <span className="text-red-600 text-xs">No prediction</span>
        </div>
      );
    }

    return null;
  };

  const FinishedMatchCard = ({ match }: { match: Match }) => {
    const trafficLightStatus = getTrafficLightStatus(match);

    return (
      <Card
        className="cursor-pointer hover:shadow-lg transition-shadow duration-300 border-l-4 border-gray-400"
        onClick={() => navigate.push(`/match/${match.id}`)}>
        <CardContent className="p-4">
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
                <div className="text-2xl font-bold text-gray-700">
                  {match.homeScore} - {match.awayScore}
                </div>
                <div className="text-xs text-gray-500">FINAL</div>
              </div>

              <div className="text-center">
                <div className="text-lg mb-1">{match.awayFlag}</div>
                <div className="text-sm font-medium text-gray-800">
                  {match.awayTeam}
                </div>
              </div>
            </div>

            <div className="ml-4">
              <div className="text-xs text-gray-500">
                {formatShortDate(match.kickoff)}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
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
          <h1 className="text-4xl font-bold text-blue-900">Previous Results</h1>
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
                All Completed Matches ({finishedMatches.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {finishedMatches.length > 0 ? (
                <div className="space-y-4">
                  {finishedMatches.map((match) => (
                    <FinishedMatchCard key={match.id} match={match} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No completed matches yet.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PreviousResults;
