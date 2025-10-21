"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Users,
  CheckCircle,
  XCircle,
  Crown,
  User,
  Trophy,
} from "lucide-react";
import { mockPlayers, mockPredictions, mockMatches } from "@/data/mockData";
import { Player } from "@/types/football";
import { useAuth } from "@/hooks/use-auth";

const Admin = () => {
  const navigate = useRouter();
  const { isLoggedIn, userRole, isLoading } = useAuth();

  // Get upcoming matches (next 3 matches)
  const upcomingMatches = mockMatches
    .filter((match) => match.status === "upcoming")
    .slice(0, 3);

  // Check if a player has made a prediction for a specific match
  const hasPredictionForMatch = (playerName: string, matchId: string) => {
    return mockPredictions.some(
      (prediction) =>
        prediction.userId === playerName && prediction.matchId === matchId
    );
  };

  // Get player's prediction status for upcoming matches
  const getPlayerPredictionStatus = (player: Player) => {
    const totalUpcoming = upcomingMatches.length;
    const predictionsMade = upcomingMatches.filter((match) =>
      hasPredictionForMatch(player.name, match.id)
    ).length;

    return {
      made: predictionsMade,
      total: totalUpcoming,
      percentage:
        totalUpcoming > 0
          ? Math.round((predictionsMade / totalUpcoming) * 100)
          : 0,
    };
  };

  // Redirect if not logged in or not admin
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  if (!isLoggedIn) {
    navigate.push("/login");
    return null;
  }

  if (userRole !== "administrator") {
    navigate.push("/tournaments");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            onClick={() => navigate.back()}
            className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
          <h1 className="text-4xl font-bold text-blue-900 flex items-center gap-2">
            <Crown className="h-8 w-8 text-yellow-500" />
            Game Administration
          </h1>
        </div>

        {/* Upcoming Matches Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-blue-600" />
              Upcoming Matches Requiring Predictions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {upcomingMatches.map((match) => (
                <div
                  key={match.id}
                  className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-blue-800">
                      {match.competition}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      Upcoming
                    </Badge>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <span className="text-lg">{match.homeFlag}</span>
                      <span className="font-medium">{match.homeTeam}</span>
                      <span className="text-gray-500">vs</span>
                      <span className="font-medium">{match.awayTeam}</span>
                      <span className="text-lg">{match.awayFlag}</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {new Date(match.kickoff).toLocaleDateString()} at{" "}
                      {new Date(match.kickoff).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Players List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-green-600" />
              Player Management ({mockPlayers.length} players)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockPlayers.map((player) => {
                const predictionStatus = getPlayerPredictionStatus(player);

                return (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <span className="text-2xl">{player.avatar}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-800">
                            {player.name}
                          </span>
                          {player.role === "administrator" && (
                            <Badge
                              variant="default"
                              className="bg-yellow-500 text-yellow-900">
                              <Crown className="h-3 w-3 mr-1" />
                              Admin
                            </Badge>
                          )}
                          {player.role === "player" && (
                            <Badge variant="secondary">
                              <User className="h-3 w-3 mr-1" />
                              Player
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-600">
                          {player.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      {/* Prediction Status */}
                      <div className="text-center">
                        <div className="text-sm font-medium text-gray-700">
                          Upcoming Predictions
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-bold text-blue-600">
                            {predictionStatus.made}/{predictionStatus.total}
                          </span>
                          <span className="text-sm text-gray-500">
                            ({predictionStatus.percentage}%)
                          </span>
                          {predictionStatus.made === predictionStatus.total ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500" />
                          )}
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="text-center">
                        <div className="text-sm font-medium text-gray-700">
                          Total Predictions
                        </div>
                        <div className="font-bold text-gray-800">
                          {player.correctPredictions}/{player.totalPredictions}
                        </div>
                        <div className="text-sm text-gray-500">
                          {player.totalPredictions > 0
                            ? Math.round(
                                (player.correctPredictions /
                                  player.totalPredictions) *
                                  100
                              )
                            : 0}
                          % accuracy
                        </div>
                      </div>

                      {/* Points */}
                      <div className="text-center">
                        <div className="text-sm font-medium text-gray-700">
                          Points
                        </div>
                        <div className="text-xl font-bold text-blue-600">
                          {player.points}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;
