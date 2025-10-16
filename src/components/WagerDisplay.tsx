"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Link, Image, DollarSign } from "lucide-react";
import { Wager } from "@/types/football";

interface WagerDisplayProps {
  wagers: Wager[];
  playerName: string;
}

const WagerDisplay: React.FC<WagerDisplayProps> = ({ wagers, playerName }) => {
  if (!wagers || wagers.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Wagers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-4">
            {playerName} hasn&apos;t placed any wagers yet
          </p>
        </CardContent>
      </Card>
    );
  }

  const totalValue = wagers.reduce((sum, wager) => sum + wager.price, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Wagers ({wagers.length})
          </div>
          <div className="text-lg font-bold text-green-600">
            Total: ${totalValue.toFixed(2)}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {wagers.map((wager) => (
            <div key={wager.id} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-lg">{wager.name}</h4>
                <span className="text-lg font-bold text-green-600">
                  ${wager.price}
                </span>
              </div>

              <p className="text-gray-700 mb-3">{wager.description}</p>

              <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-400 mb-3">
                <p className="text-sm text-blue-800">
                  <strong>Why this item:</strong> &quot;{wager.motivation}&quot;
                </p>
              </div>

              {(wager.image || wager.link) && (
                <div className="flex gap-3">
                  {wager.image && (
                    <a
                      href={wager.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 transition-colors">
                      <Image className="h-4 w-4" />
                      View Image
                    </a>
                  )}
                  {wager.link && (
                    <a
                      href={wager.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 transition-colors">
                      <Link className="h-4 w-4" />
                      View Link
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default WagerDisplay;
