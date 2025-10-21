"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Trophy,
  Calendar,
  Users,
  LogOut,
  User,
  Crown,
  Settings,
} from "lucide-react";
import { mockTournaments } from "@/data/mockData";
import { Tournament } from "@/types/football";
import { formatShortDate } from "@/lib/dateUtils";
import { useAuth } from "@/hooks/use-auth";

const Tournaments = () => {
  const navigate = useRouter();
  const [tournaments] = useState<Tournament[]>(mockTournaments);
  const [displayName, setDisplayName] = useState("");
  const { currentUser, isLoggedIn, isLoading, logout, userRole } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    if (!isLoggedIn) {
      navigate.push("/login");
      return;
    }

    // Get or set display name (alias or name from localStorage)
    const storedDisplayName = localStorage.getItem("userDisplayName");
    if (storedDisplayName) {
      setDisplayName(storedDisplayName);
    } else if (currentUser) {
      // Extract name from email as fallback
      const emailName = currentUser.split("@")[0];
      const capitalizedName =
        emailName.charAt(0).toUpperCase() + emailName.slice(1);
      setDisplayName(capitalizedName);
      localStorage.setItem("userDisplayName", capitalizedName);
    }
  }, [navigate, isLoggedIn, isLoading, currentUser]);

  const handleLogout = () => {
    logout();
    navigate.push("/login");
  };

  // Show loading while checking auth state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  // Redirect if not logged in
  if (!isLoggedIn) {
    return null;
  }

  const currentTournaments = tournaments.filter((t) => t.status === "ongoing");
  const completedTournaments = tournaments.filter(
    (t) => t.status === "completed"
  );

  const TournamentCard = ({ tournament }: { tournament: Tournament }) => {
    const userPosition =
      tournament.participants.findIndex((p) => p.email === currentUser) + 1;

    return (
      <Card
        className="hover:shadow-lg transition-shadow cursor-pointer"
        onClick={() => navigate.push(`/tournament/${tournament.id}`)}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{tournament.name}</CardTitle>
            <div
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                tournament.status === "ongoing"
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-100 text-gray-800"
              }`}>
              {tournament.status === "ongoing" ? "Active" : "Completed"}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center text-sm text-gray-600">
              <Calendar className="h-4 w-4 mr-2" />
              {formatShortDate(tournament.startDate)} -{" "}
              {formatShortDate(tournament.endDate)}
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Users className="h-4 w-4 mr-2" />
              {tournament.participants.length} participants
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <Trophy className="h-4 w-4 mr-2" />
              Your position: #{userPosition}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const showSeparateHeadings =
    currentTournaments.length > 0 && completedTournaments.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-blue-900">My Tournaments</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Welcome, {displayName}</span>
            <Button
              onClick={() => navigate.push("/user-profile")}
              variant="outline"
              size="sm"
              className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profile
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        <div className="space-y-8">
          {/* Admin Card - Only visible to administrators */}
          {userRole === "administrator" && (
            <Card
              className="bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => navigate.push("/admin")}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-yellow-900">
                  <Crown className="h-6 w-6 text-yellow-600" />
                  Administrate Game
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Manage players, view prediction status, and control game
                  settings.
                </p>
                <Button
                  variant="default"
                  className="bg-yellow-600 hover:bg-yellow-700 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate.push("/admin");
                  }}>
                  <Settings className="h-4 w-4 mr-2" />
                  Go to Admin Panel
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Current Tournaments */}
          {showSeparateHeadings && currentTournaments.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                Current Tournaments
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentTournaments.map((tournament) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}

          {/* Previous Tournaments */}
          {showSeparateHeadings && completedTournaments.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                Previous Tournaments
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {completedTournaments.map((tournament) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}

          {/* All tournaments under single heading */}
          {!showSeparateHeadings && (
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800">
                Tournaments
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tournaments.map((tournament) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tournaments;
