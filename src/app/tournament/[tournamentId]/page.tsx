"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  ArrowLeft,
  Medal,
  Crown,
  Calendar,
  Target,
  BarChart3,
  Clock,
  History,
} from "lucide-react";
import { mockTournaments } from "@/data/mockData";
import { Tournament, TournamentParticipant } from "@/types/football";
import ProgressChart from "@/components/ProgressChart";
import { mockPlayers } from "@/data/mockData";
import { formatShortDate } from "@/lib/dateUtils";
import { useAuth } from "@/hooks/use-auth";

const TournamentDetail = () => {
  const { tournamentId } = useParams();
  const navigate = useRouter();
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const { isLoggedIn, currentUser, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return; // Wait for auth state to load

    if (!isLoggedIn) {
      navigate.push("/tournaments");
      return;
    }

    const foundTournament = mockTournaments.find((t) => t.id === tournamentId);
    if (foundTournament) {
      setTournament(foundTournament);
    } else {
      navigate.push("/tournaments");
    }
  }, [tournamentId, navigate, isLoggedIn, isLoading]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  // Redirect if not logged in (this will be handled by useEffect, but show loading to prevent flash)
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div>Redirecting...</div>
      </div>
    );
  }

  if (!tournament) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div>Loading tournament...</div>
      </div>
    );
  }

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />;
      default:
        return (
          <span className="text-lg font-bold text-gray-600">#{position}</span>
        );
    }
  };

  const isCurrentUser = (email: string) => email === currentUser;

  const getDisplayName = (participant: TournamentParticipant) => {
    if (participant.displayName) {
      return participant.displayName;
    }
    // Fallback to email name
    const emailName = participant.email.split("@")[0];
    return emailName.charAt(0).toUpperCase() + emailName.slice(1);
  };

  const handleUserClick = (participant: TournamentParticipant) => {
    // Navigate directly using the userId from the participant
    navigate.push(`/user/${participant.userId}`);
  };

  const navigationItems = [
    {
      title: "Leaderboard",
      description: "View current rankings and statistics",
      icon: Trophy,
      path: "/leaderboard",
      color: "bg-yellow-50 hover:bg-yellow-100 border-yellow-200",
    },
    {
      title: "Upcoming Matches",
      description: "Make predictions for upcoming games",
      icon: Clock,
      path: "/upcoming-matches",
      color: "bg-blue-50 hover:bg-blue-100 border-blue-200",
    },
    {
      title: "Previous Results",
      description: "Check results and scoring",
      icon: History,
      path: "/previous-results",
      color: "bg-green-50 hover:bg-green-100 border-green-200",
    },
    {
      title: "Tournament Progress",
      description: "Track your performance over time",
      icon: BarChart3,
      path: "/tournament-progress",
      color: "bg-purple-50 hover:bg-purple-100 border-purple-200",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-8">
          <Button
            onClick={() => navigate.push("/tournaments")}
            variant="outline"
            size="sm"
            className="mr-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Tournaments
          </Button>
          <h1 className="text-4xl font-bold text-blue-900">
            {tournament.name}
          </h1>
        </div>

        {/* Tournament Progress - Full Width */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-6 w-6 text-purple-600" />
              Tournament Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressChart players={mockPlayers} />
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Tournament Info */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Tournament Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Status
                  </label>
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-1 ${
                      tournament.status === "ongoing"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}>
                    {tournament.status === "ongoing"
                      ? "Current Tournament"
                      : "Final Ranking"}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Duration
                  </label>
                  <p className="text-sm mt-1">
                    {formatShortDate(tournament.startDate)} -{" "}
                    {formatShortDate(tournament.endDate)}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">
                    Participants
                  </label>
                  <p className="text-sm mt-1">
                    {tournament.participants.length} players
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Rankings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  {tournament.status === "ongoing"
                    ? "Current Ranking"
                    : "Final Ranking"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tournament.participants.map((participant, index) => (
                    <div
                      key={participant.email}
                      onClick={() => handleUserClick(participant)}
                      className={`flex items-center justify-between p-4 rounded-lg border transition-all duration-200 cursor-pointer hover:shadow-md hover:scale-105 ${
                        isCurrentUser(participant.email)
                          ? "bg-blue-50 border-blue-200 hover:bg-blue-100"
                          : "bg-white border-gray-200 hover:bg-gray-50"
                      }`}>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10">
                          {getRankIcon(index + 1)}
                        </div>
                        <div>
                          <p className="font-medium">
                            {getDisplayName(participant)}
                            {isCurrentUser(participant.email) && (
                              <span className="text-blue-600 ml-2">(Me)</span>
                            )}
                          </p>
                          <p className="text-sm text-gray-600">
                            {participant.correctPredictions}/
                            {participant.totalPredictions} correct
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-blue-600">
                          {participant.points}
                        </p>
                        <p className="text-sm text-gray-600">points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Navigation to Tournament Features */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Tournament Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {navigationItems.map((item) => (
                <Card
                  key={item.path}
                  className={`cursor-pointer transition-all duration-200 ${item.color} hover:shadow-md`}
                  onClick={() => navigate.push(item.path)}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-full bg-white shadow-sm">
                        <item.icon className="h-6 w-6 text-gray-700" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TournamentDetail;
