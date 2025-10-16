"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Match } from '@/types/football';
import { Button } from "@/components/ui/button";
import { Clock, Trophy, Lock, Eye } from "lucide-react";

interface MatchCardProps {
  match: Match;
  onPredict: () => void;
  hasPrediction: boolean;
}

const MatchCard: React.FC<MatchCardProps> = ({
  match,
  onPredict,
  hasPrediction,
}) => {
  const router = useRouter();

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
        return "FT";
      default:
        return match.kickoff.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        });
    }
  };

  const isPredictionAllowed = () => {
    if (match.status !== "upcoming") return false;

    const now = new Date();
    const oneHourBeforeKickoff = new Date(
      match.kickoff.getTime() - 60 * 60 * 1000
    );

    return now < oneHourBeforeKickoff;
  };

  const getTimeUntilCutoff = () => {
    const now = new Date();
    const oneHourBeforeKickoff = new Date(
      match.kickoff.getTime() - 60 * 60 * 1000
    );
    const timeDiff = oneHourBeforeKickoff.getTime() - now.getTime();

    if (timeDiff <= 0) return null;

    const hours = Math.floor(timeDiff / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const predictionAllowed = isPredictionAllowed();
  const timeUntilCutoff = getTimeUntilCutoff();

  const handleViewDetails = () => {
    navigate.push(`/match/${match.id}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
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

      <div className="flex items-center justify-between">
        <div
          className="flex items-center space-x-4 flex-1"
          onClick={handleViewDetails}>
          <div className="text-center cursor-pointer">
            <div className="text-2xl mb-1">{match.homeFlag}</div>
            <div className="font-semibold text-gray-800">{match.homeTeam}</div>
          </div>

          <div className="text-center cursor-pointer">
            <div className="text-3xl font-bold text-blue-600">
              {match.homeScore} - {match.awayScore}
            </div>
            {match.status === "live" && (
              <div className="flex items-center justify-center gap-1 text-red-500 text-sm">
                <Clock className="h-3 w-3" />
                <span>Live</span>
              </div>
            )}
          </div>

          <div className="text-center cursor-pointer">
            <div className="text-2xl mb-1">{match.awayFlag}</div>
            <div className="font-semibold text-gray-800">{match.awayTeam}</div>
          </div>
        </div>

        <div className="ml-4 flex flex-col items-center space-y-2">
          <Button
            onClick={handleViewDetails}
            variant="outline"
            size="sm"
            className="mb-2">
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>

          {match.status === "upcoming" && (
            <>
              {predictionAllowed ? (
                <>
                  <Button
                    onClick={onPredict}
                    className={`${
                      hasPrediction
                        ? "bg-green-500 hover:bg-green-600"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}>
                    {hasPrediction ? "Predicted ✓" : "Predict"}
                  </Button>
                  {timeUntilCutoff && (
                    <div className="text-xs text-gray-500 text-center">
                      <Clock className="h-3 w-3 inline mr-1" />
                      {timeUntilCutoff} left
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center">
                  <Button disabled className="bg-gray-400 cursor-not-allowed">
                    <Lock className="h-4 w-4 mr-2" />
                    {hasPrediction ? "Predicted" : "Closed"}
                  </Button>
                  <div className="text-xs text-red-500 mt-1">
                    Predictions closed
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default MatchCard;
