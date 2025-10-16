"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Player } from '@/types/football';

interface ProgressChartProps {
  players: Player[];
}

const ProgressChart: React.FC<ProgressChartProps> = ({ players }) => {
  // Mock historical data for demonstration
  const generateHistoricalData = () => {
    const matches = [
      "Match 1",
      "Match 2",
      "Match 3",
      "Match 4",
      "Match 5",
      "Current",
    ];

    return matches.map((match, index) => {
      const dataPoint: Record<string, string | number> = { match };

      players.forEach((player) => {
        // Simulate progressive point accumulation
        const progression = (player.points / 5) * (index + 1);
        dataPoint[player.name] = Math.round(progression);
      });

      return dataPoint;
    });
  };

  const data = generateHistoricalData();
  const colors = ["#3B82F6", "#EF4444", "#10B981", "#F59E0B", "#8B5CF6"];

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis
            dataKey="match"
            tick={{ fontSize: 12 }}
            className="text-gray-600"
          />
          <YAxis tick={{ fontSize: 12 }} className="text-gray-600" />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            }}
          />
          <Legend />
          {players.map((player, index) => (
            <Line
              key={player.id}
              type="monotone"
              dataKey={player.name}
              stroke={colors[index % colors.length]}
              strokeWidth={3}
              dot={{
                fill: colors[index % colors.length],
                strokeWidth: 2,
                r: 4,
              }}
              activeDot={{ r: 6, stroke: colors[index % colors.length] }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressChart;
