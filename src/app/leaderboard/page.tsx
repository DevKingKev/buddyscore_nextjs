"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Trophy, Award, Target, ArrowLeft } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { mockPlayers } from "@/data/mockData";
import { Player } from "@/types/football";
import { useAuth } from "@/hooks/use-auth";

const Leaderboard = () => {
  const navigate = useRouter();
  const { currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-2xl font-semibold text-blue-900">Loading...</div>
      </div>
    );
  }

  // Calculate points for players (same logic as in Index)
  const calculatePoints = () => {
    return mockPlayers
      .map((player) => {
        // For now using mock points, in real app this would calculate from predictions
        return { ...player };
      })
      .sort((a, b) => b.points - a.points);
  };

  const players = calculatePoints();

  const handlePlayerClick = (player: Player) => {
    navigate.push(`/user/${player.id}`);
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Award className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return <Target className="h-5 w-5 text-gray-300" />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-500";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-400";
      case 3:
        return "bg-gradient-to-r from-amber-500 to-amber-600";
      default:
        return "bg-gradient-to-r from-blue-500 to-blue-600";
    }
  };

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
            <Trophy className="h-8 w-8 text-yellow-500" />
            Leaderboard
          </h1>
          <div className="ml-auto">
            <Button
              onClick={() => navigate.push("/tournament/1")}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700">
              <Trophy className="h-4 w-4" />
              Go to Tournament
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-20">Rank</TableHead>
                <TableHead>Player</TableHead>
                <TableHead className="text-center">Predictions</TableHead>
                <TableHead className="text-center">Accuracy</TableHead>
                <TableHead className="text-center">Points</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {players.map((player, index) => {
                const rank = index + 1;
                const accuracy =
                  player.totalPredictions > 0
                    ? Math.round(
                        (player.correctPredictions / player.totalPredictions) *
                          100
                      )
                    : 0;
                const isCurrentUser = player.email === currentUser;

                return (
                  <TableRow
                    key={player.id}
                    onClick={() => handlePlayerClick(player)}
                    className={`cursor-pointer transition-colors hover:bg-gray-50 ${
                      rank <= 3 ? "bg-gradient-to-r" : ""
                    } ${
                      rank === 1
                        ? "from-yellow-50 to-transparent"
                        : rank === 2
                        ? "from-gray-50 to-transparent"
                        : rank === 3
                        ? "from-amber-50 to-transparent"
                        : ""
                    } ${
                      isCurrentUser
                        ? "bg-blue-50 border-l-4 border-blue-500"
                        : ""
                    }`}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${getRankColor(
                            rank
                          )}`}>
                          {rank}
                        </div>
                        {getRankIcon(rank)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{player.avatar}</span>
                        <div>
                          <div
                            className={`font-semibold ${
                              isCurrentUser ? "text-blue-800" : "text-gray-800"
                            }`}>
                            {player.name}{" "}
                            {isCurrentUser && (
                              <span className="text-blue-600">(Me)</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="text-sm">
                        <div className="font-medium">
                          {player.correctPredictions}/{player.totalPredictions}
                        </div>
                        <div className="text-gray-500">correct</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div
                        className={`text-lg font-semibold ${
                          isCurrentUser ? "text-blue-700" : "text-blue-600"
                        }`}>
                        {accuracy}%
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div
                        className={`text-2xl font-bold ${
                          isCurrentUser ? "text-blue-700" : "text-blue-600"
                        }`}>
                        {player.points}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
