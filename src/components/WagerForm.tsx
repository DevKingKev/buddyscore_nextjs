"use client";

import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Plus, X, Link, Image } from "lucide-react";
import { Wager } from '@/types/football';

interface WagerFormProps {
  wagers: Wager[];
  onWagersChange: (wagers: Wager[]) => void;
  maxWagers?: number;
}

const WagerForm: React.FC<WagerFormProps> = ({
  wagers,
  onWagersChange,
  maxWagers = 10,
}) => {
  const [currentWager, setCurrentWager] = useState<Partial<Wager>>({
    name: "",
    description: "",
    price: 0,
    motivation: "",
    image: "",
    link: "",
  });

  const addWager = () => {
    if (wagers.length >= maxWagers) return;

    if (
      !currentWager.name ||
      !currentWager.description ||
      !currentWager.price ||
      !currentWager.motivation
    ) {
      alert("Please fill in all required fields");
      return;
    }

    const newWager: Wager = {
      id: Math.random().toString(),
      name: currentWager.name,
      description: currentWager.description,
      price: currentWager.price,
      motivation: currentWager.motivation,
      image: currentWager.image || undefined,
      link: currentWager.link || undefined,
    };

    onWagersChange([...wagers, newWager]);
    setCurrentWager({
      name: "",
      description: "",
      price: 0,
      motivation: "",
      image: "",
      link: "",
    });
  };

  const removeWager = (id: string) => {
    onWagersChange(wagers.filter((w) => w.id !== id));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add Wager ({wagers.length}/{maxWagers})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                value={currentWager.name || ""}
                onChange={(e) =>
                  setCurrentWager({ ...currentWager, name: e.target.value })
                }
                placeholder="What are you wagering?"
              />
            </div>
            <div>
              <Label htmlFor="price">Price *</Label>
              <Input
                id="price"
                type="number"
                value={currentWager.price || ""}
                onChange={(e) =>
                  setCurrentWager({
                    ...currentWager,
                    price: parseFloat(e.target.value) || 0,
                  })
                }
                placeholder="Value of the item"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={currentWager.description || ""}
              onChange={(e) =>
                setCurrentWager({
                  ...currentWager,
                  description: e.target.value,
                })
              }
              placeholder="Describe what you're wagering"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="motivation">Motivation *</Label>
            <Textarea
              id="motivation"
              value={currentWager.motivation || ""}
              onChange={(e) =>
                setCurrentWager({ ...currentWager, motivation: e.target.value })
              }
              placeholder="Why did you choose this particular item?"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="image" className="flex items-center gap-1">
                <Image className="h-4 w-4" />
                Image URL
              </Label>
              <Input
                id="image"
                value={currentWager.image || ""}
                onChange={(e) =>
                  setCurrentWager({ ...currentWager, image: e.target.value })
                }
                placeholder="Optional image URL"
              />
            </div>
            <div>
              <Label htmlFor="link" className="flex items-center gap-1">
                <Link className="h-4 w-4" />
                Link URL
              </Label>
              <Input
                id="link"
                value={currentWager.link || ""}
                onChange={(e) =>
                  setCurrentWager({ ...currentWager, link: e.target.value })
                }
                placeholder="Optional link URL"
              />
            </div>
          </div>

          <Button
            onClick={addWager}
            disabled={wagers.length >= maxWagers}
            className="w-full">
            Add Wager
          </Button>
        </CardContent>
      </Card>

      {wagers.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Your Wagers</h3>
          {wagers.map((wager) => (
            <Card key={wager.id}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{wager.name}</h4>
                      <span className="text-sm text-green-600 font-medium">
                        ${wager.price}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{wager.description}</p>
                    <p className="text-sm text-blue-600 italic">
                      &ldquo;{wager.motivation}&rdquo;
                    </p>

                    <div className="flex gap-2">
                      {wager.image && (
                        <a
                          href={wager.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1">
                          <Image className="h-3 w-3" />
                          View Image
                        </a>
                      )}
                      {wager.link && (
                        <a
                          href={wager.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1">
                          <Link className="h-3 w-3" />
                          View Link
                        </a>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeWager(wager.id)}
                    className="text-red-500 hover:text-red-700">
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default WagerForm;
