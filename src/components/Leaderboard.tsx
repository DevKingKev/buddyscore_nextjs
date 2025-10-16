"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Player } from '@/types/football';
import { Trophy, Award, Target } from "lucide-react";

interface LeaderboardProps {
  players: Player[];
  currentUser?: string;
}

const Leaderboard: React.FC<LeaderboardProps> = ({
  players,
  currentUser = "John Doe",
}) => {
  const router = useRouter();

  const handlePlayerClick = (player: Player) => {
    navigate.push(`/user/${player.id}`);
  };

  const handleLeaderboardClick = () => {
    navigate.push("/leaderboard");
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
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2
        className="text-2xl font-semibold mb-6 text-gray-800 flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors"
        onClick={handleLeaderboardClick}>
        <Trophy className="h-6 w-6 text-yellow-500" />
        Leaderboard
      </h2>

      <div className="space-y-3">
        {players.map((player, index) => {
          const rank = index + 1;
          const accuracy =
            player.totalPredictions > 0
              ? Math.round(
                  (player.correctPredictions / player.totalPredictions) * 100
                )
              : 0;
          const isCurrentUser = player.name === currentUser;

          return (
            <div
              key={player.id}
              onClick={() => handlePlayerClick(player)}
              className={`p-4 rounded-lg cursor-pointer ${
                rank <= 3 ? "ring-2 ring-offset-2" : ""
              } ${
                rank === 1
                  ? "ring-yellow-400 bg-yellow-50"
                  : rank === 2
                  ? "ring-gray-400 bg-gray-50"
                  : rank === 3
                  ? "ring-amber-500 bg-amber-50"
                  : "bg-gray-50"
              } transition-all duration-300 hover:scale-105 hover:shadow-md ${
                isCurrentUser ? "ring-2 ring-blue-500 bg-blue-50" : ""
              }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${getRankColor(
                      rank
                    )}`}>
                    {rank}
                  </div>
                  <div className="flex items-center gap-2">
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
                      <div className="text-sm text-gray-500">
                        {player.correctPredictions}/{player.totalPredictions}{" "}
                        correct ({accuracy}%)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className={`text-2xl font-bold ${
                      isCurrentUser ? "text-blue-700" : "text-blue-600"
                    }`}>
                    {player.points}
                  </div>
                  <div className="text-sm text-gray-500">points</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Leaderboard;
