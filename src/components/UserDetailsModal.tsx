"use client";

import React from "react";
import Modal from "./ui/modal";
import { Player, Prediction, Match } from "@/types/football";
import { Trophy, Target, Calendar } from "lucide-react";
import { formatShortDate } from "@/lib/dateUtils";

interface UserDetailsModalProps {
  player: Player;
  predictions: Prediction[];
  matches: Match[];
  onClose: () => void;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({
  player,
  predictions,
  matches,
  onClose,
}) => {
  const getUserPredictions = () => {
    return predictions.filter((p) => p.userId === player.name);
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

  const userPredictions = getUserPredictions();

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={`${player.avatar} ${player.name}'s Predictions`}>
      <div className="p-6">
        <div className="mb-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {player.points}
              </div>
              <div className="text-sm text-gray-600">Total Points</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {player.correctPredictions}
              </div>
              <div className="text-sm text-gray-600">Correct</div>
            </div>
            <div className="bg-amber-50 p-4 rounded-lg">
              <div className="text-2xl font-bold text-amber-600">
                {player.totalPredictions}
              </div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Target className="h-5 w-5" />
            Predictions ({userPredictions.length})
          </h3>

          {userPredictions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No predictions made yet
            </p>
          ) : (
            userPredictions.map((prediction) => {
              const match = matches.find((m) => m.id === prediction.matchId);
              if (!match) return null;

              const points = calculatePoints(prediction);
              const isCorrect = points > 0;

              return (
                <div
                  key={prediction.id}
                  className="border rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{match.homeFlag}</span>
                      <span className="font-medium">{match.homeTeam}</span>
                      <span className="text-gray-500">vs</span>
                      <span className="font-medium">{match.awayTeam}</span>
                      <span className="text-2xl">{match.awayFlag}</span>
                    </div>
                    {match.status === "finished" && (
                      <div
                        className={`px-2 py-1 rounded text-sm font-medium ${
                          isCorrect
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}>
                        {points === 3
                          ? "Perfect!"
                          : points === 1
                          ? "Close!"
                          : "Wrong"}
                        {points > 0 && ` (+${points})`}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div>
                      Predicted: {prediction.homeScore} - {prediction.awayScore}
                      {match.status === "finished" && (
                        <span className="ml-2">
                          | Actual: {match.homeScore} - {match.awayScore}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {formatShortDate(new Date(prediction.timestamp))}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </Modal>
  );
};

export default UserDetailsModal;
