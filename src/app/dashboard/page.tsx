"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Match, Player, Prediction } from "@/types/football";
import { mockMatches, mockPlayers, mockPredictions } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Circle, Calendar, Clock, Trophy } from "lucide-react";
import Leaderboard from "@/components/Leaderboard";
import PredictionModal from "@/components/PredictionModal";
import { formatShortDate, formatShortTime, isToday } from "@/lib/dateUtils";
import { useAuth } from "@/hooks/use-auth";

const Index = () => {
  const navigate = useRouter();
  const { currentUser, isLoading } = useAuth();
  const [matches] = useState<Match[]>(mockMatches);
  const [players] = useState<Player[]>(mockPlayers);
  const [predictions, setPredictions] = useState<Prediction[]>(mockPredictions);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [today, setToday] = useState(new Date());

  useEffect(() => {
    setToday(new Date());
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="text-2xl font-semibold text-blue-900">Loading...</div>
      </div>
    );
  }

  // Filter matches
  const liveMatches = matches.filter((match) => match.status === "live");
  const finishedMatches = matches
    .filter((match) => match.status === "finished")
    .sort((a, b) => b.kickoff.getTime() - a.kickoff.getTime());
  const upcomingMatches = matches
    .filter((match) => match.status === "upcoming")
    .sort((a, b) => a.kickoff.getTime() - b.kickoff.getTime());

  // Get today's matches
  const todaysMatches = upcomingMatches.filter((match) => {
    return isToday(match.kickoff);
  });

  // Calculate points for players
  const calculatePoints = () => {
    return players.map((player) => {
      const playerPredictions = predictions.filter(
        (prediction) => prediction.userId === player.name
      );
      let correctPredictions = 0;

      playerPredictions.forEach((prediction) => {
        const matched = finishedMatches.find(
          (match) => match.id === prediction.matchId
        );
        if (
          matched &&
          matched.homeScore === prediction.homeScore &&
          matched.awayScore === prediction.awayScore
        ) {
          correctPredictions++;
        }
      });

      return {
        ...player,
        correctPredictions,
        totalPredictions: playerPredictions.length,
        points: correctPredictions * 3,
      };
    });
  };

  const sortedPlayers = calculatePoints().sort((a, b) => b.points - a.points);

  const handlePrediction = (
    matchId: string,
    homeScore: number,
    awayScore: number
  ) => {
    const newPrediction: Prediction = {
      id: Math.random().toString(),
      matchId,
      userId: currentUser || "",
      homeScore,
      awayScore,
      timestamp: new Date(),
    };

    setPredictions((prev) => [...prev, newPrediction]);
    setSelectedMatch(null);
  };

  const LiveMatchCard = ({ match }: { match: Match }) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">
          {match.homeTeam} vs {match.awayTeam}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          Score: {match.homeScore} - {match.awayScore}
        </p>
        <p>Competition: {match.competition}</p>
      </CardContent>
    </Card>
  );

  const TodaysMatchCard = ({ match }: { match: Match }) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">
          {match.homeTeam} vs {match.awayTeam}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>Kickoff: {formatShortTime(match.kickoff)}</p>
        <Button onClick={() => setSelectedMatch(match)}>Predict</Button>
      </CardContent>
    </Card>
  );

  const UpcomingMatchCard = ({ match }: { match: Match }) => (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-600">
          {match.competition}
        </span>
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
              {formatShortDate(match.kickoff)} {formatShortTime(match.kickoff)}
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
            className="px-3 py-1 rounded text-sm bg-blue-500 text-white hover:bg-blue-600">
            Predict
          </button>
        </div>
      </div>
    </div>
  );

  const FinishedMatchCard = ({ match }: { match: Match }) => (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">
          {match.homeTeam} vs {match.awayTeam}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          Result: {match.homeScore} - {match.awayScore}
        </p>
        <p>Competition: {match.competition}</p>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-blue-900">
            Euro 2024 Predictions
          </h1>
          <Button
            onClick={() => navigate.push("/user-profile")}
            className="bg-blue-500 hover:bg-blue-600 text-white">
            My Profile
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Live Matches */}
            {liveMatches.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center gap-2">
                  <Circle className="h-6 w-6 text-red-500 animate-pulse" />
                  Live Matches
                </h2>
                <div className="space-y-4">
                  {liveMatches.map((match) => (
                    <LiveMatchCard key={match.id} match={match} />
                  ))}
                </div>
              </div>
            )}

            {/* Today's Matches */}
            {todaysMatches.length > 0 ? (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h2 className="text-2xl font-semibold mb-6 text-gray-800 flex items-center gap-2">
                  <Calendar className="h-6 w-6 text-blue-500" />
                  Today&apos;s Matches
                </h2>
                <div className="space-y-4">
                  {todaysMatches.map((match) => (
                    <TodaysMatchCard key={match.id} match={match} />
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* Upcoming Matches Preview */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
                      <Clock className="h-6 w-6 text-blue-500" />
                      Upcoming Matches
                    </h2>
                    <Button
                      onClick={() => navigate.push("/upcoming-matches")}
                      variant="outline"
                      size="sm">
                      View All
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {upcomingMatches.slice(0, 3).map((match) => (
                      <UpcomingMatchCard key={match.id} match={match} />
                    ))}
                  </div>
                </div>

                {/* Previous Results Preview */}
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2">
                      <Trophy className="h-6 w-6 text-green-500" />
                      Previous Results
                    </h2>
                    <Button
                      onClick={() => navigate.push("/previous-results")}
                      variant="outline"
                      size="sm">
                      View All
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {finishedMatches.slice(0, 5).map((match) => (
                      <FinishedMatchCard key={match.id} match={match} />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Leaderboard players={sortedPlayers} currentUser={currentUser} />
          </div>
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

export default Index;
