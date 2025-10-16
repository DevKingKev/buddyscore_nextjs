"use client";

import React, { useState } from "react";
import { Match } from '@/types/football';
import { Button } from "@/components/ui/button";
import { X, Clock, Lock } from "lucide-react";

interface PredictionModalProps {
  match: Match;
  onPredict: (matchId: string, homeScore: number, awayScore: number) => void;
  onClose: () => void;
}

const PredictionModal: React.FC<PredictionModalProps> = ({
  match,
  onPredict,
  onClose,
}) => {
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);

  const isPredictionAllowed = () => {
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

  const handleSubmit = () => {
    if (isPredictionAllowed()) {
      onPredict(match.id, homeScore, awayScore);
    }
  };

  const predictionAllowed = isPredictionAllowed();
  const timeUntilCutoff = getTimeUntilCutoff();

  const ScoreSelector = ({
    label,
    score,
    setScore,
    flag,
    disabled = false,
  }: {
    label: string;
    score: number;
    setScore: (score: number) => void;
    flag: string;
    disabled?: boolean;
  }) => (
    <div className="text-center">
      <div className="text-4xl mb-2">{flag}</div>
      <div className="font-semibold text-gray-800 mb-4">{label}</div>
      <div className="flex items-center justify-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setScore(Math.max(0, score - 1))}
          className="w-8 h-8 p-0"
          disabled={disabled}>
          −
        </Button>
        <div
          className={`w-16 h-12 rounded-lg flex items-center justify-center text-2xl font-bold ${
            disabled ? "bg-gray-100 text-gray-400" : "bg-blue-100 text-blue-600"
          }`}>
          {score}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setScore(Math.min(9, score + 1))}
          className="w-8 h-8 p-0"
          disabled={disabled}>
          +
        </Button>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-800">
            Make Your Prediction
          </h3>
          <Button variant="ghost" size="sm" onClick={onClose} className="p-1">
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="text-center mb-6">
          <div className="text-sm text-gray-600 mb-2">{match.competition}</div>
          <div className="text-lg font-medium text-gray-800">
            {match.kickoff.toLocaleDateString()} •{" "}
            {match.kickoff.toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
          {timeUntilCutoff && predictionAllowed && (
            <div className="flex items-center justify-center gap-1 text-orange-600 text-sm mt-2">
              <Clock className="h-3 w-3" />
              <span>{timeUntilCutoff} left to predict</span>
            </div>
          )}
        </div>

        {!predictionAllowed && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-center gap-2 text-red-600 font-medium">
              <Lock className="h-4 w-4" />
              <span>Predictions Closed</span>
            </div>
            <div className="text-sm text-red-500 text-center mt-1">
              Predictions close 1 hour before kickoff
            </div>
          </div>
        )}

        <div className="flex items-center justify-around mb-8">
          <ScoreSelector
            label={match.homeTeam}
            score={homeScore}
            setScore={setHomeScore}
            flag={match.homeFlag}
            disabled={!predictionAllowed}
          />

          <div className="text-3xl font-bold text-gray-400 mx-4">VS</div>

          <ScoreSelector
            label={match.awayTeam}
            score={awayScore}
            setScore={setAwayScore}
            flag={match.awayFlag}
            disabled={!predictionAllowed}
          />
        </div>

        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h4 className="font-semibold text-blue-800 mb-2">Scoring System</h4>
          <div className="text-sm text-blue-600 space-y-1">
            <div>
              • Exact score + winner: <strong>3 points</strong>
            </div>
            <div>
              • Correct winner only: <strong>1 point</strong>
            </div>
          </div>
        </div>

        <div className="flex space-x-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            className="flex-1 bg-blue-500 hover:bg-blue-600"
            disabled={!predictionAllowed}>
            {predictionAllowed ? "Submit Prediction" : "Predictions Closed"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PredictionModal;
