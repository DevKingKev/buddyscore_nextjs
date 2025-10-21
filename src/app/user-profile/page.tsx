"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Player, Wager } from "@/types/football";
import { mockPlayers } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  User,
  Trophy,
  Target,
  Plus,
  Edit,
  Trash2,
  Upload,
  X,
  Save,
} from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { useAuth } from "@/hooks/use-auth";

interface WagerFormData {
  name: string;
  description: string;
  price: number;
  motivation: string;
  image?: string;
}

const UserProfile = () => {
  const navigate = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [editingAlias, setEditingAlias] = useState(false);
  const [tempAlias, setTempAlias] = useState("");
  const [player, setPlayer] = useState<Player>(
    mockPlayers.find((p) => p.name === "John Doe") || mockPlayers[0]
  );
  const [isAddingWager, setIsAddingWager] = useState(false);
  const [editingWager, setEditingWager] = useState<Wager | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const { currentUser, isLoggedIn, isLoading } = useAuth();
  const form = useForm<WagerFormData>({
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      motivation: "",
      image: "",
    },
  });

  useEffect(() => {
    if (isLoading) return;

    if (!isLoggedIn) {
      navigate.push("/login");
      return;
    }

    const storedDisplayName = localStorage.getItem("userDisplayName");
    if (storedDisplayName) {
      setDisplayName(storedDisplayName);
      setTempAlias(storedDisplayName);
    } else if (currentUser) {
      const emailName = currentUser.split("@")[0];
      const capitalizedName =
        emailName.charAt(0).toUpperCase() + emailName.slice(1);
      setDisplayName(capitalizedName);
      setTempAlias(capitalizedName);
      localStorage.setItem("userDisplayName", capitalizedName);
    }
  }, [navigate, isLoggedIn, isLoading, currentUser]);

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

  const handleSaveAlias = () => {
    if (tempAlias.trim()) {
      setDisplayName(tempAlias.trim());
      localStorage.setItem("userDisplayName", tempAlias.trim());
      setEditingAlias(false);
    }
  };

  const handleCancelAlias = () => {
    setTempAlias(displayName);
    setEditingAlias(false);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setImagePreview(result);
        form.setValue("image", result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
    form.setValue("image", "");
  };

  const onSubmit = (data: WagerFormData) => {
    const newWager: Wager = {
      id: Math.random().toString(),
      ...data,
      image: imagePreview || data.image,
    };

    if (editingWager) {
      setPlayer((prev) => ({
        ...prev,
        wagers: prev.wagers?.map((w) =>
          w.id === editingWager.id ? { ...newWager, id: editingWager.id } : w
        ) || [newWager],
      }));
      setEditingWager(null);
    } else {
      setPlayer((prev) => ({
        ...prev,
        wagers: [...(prev.wagers || []), newWager],
      }));
    }

    form.reset();
    setIsAddingWager(false);
    setImagePreview("");
    setImageFile(null);
  };

  const handleEditWager = (wager: Wager) => {
    setEditingWager(wager);
    form.reset({
      name: wager.name,
      description: wager.description,
      price: wager.price,
      motivation: wager.motivation,
      image: wager.image || "",
    });
    setImagePreview(wager.image || "");
    setIsAddingWager(true);
  };

  const handleDeleteWager = (wagerId: string) => {
    setPlayer((prev) => ({
      ...prev,
      wagers: prev.wagers?.filter((w) => w.id !== wagerId) || [],
    }));
  };

  const handleCancelForm = () => {
    setIsAddingWager(false);
    setEditingWager(null);
    setImagePreview("");
    setImageFile(null);
    form.reset();
  };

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
          <h1 className="text-4xl font-bold text-blue-900">My Profile</h1>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {/* User Info & Alias Management */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="text-4xl">{player.avatar}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    {editingAlias ? (
                      <>
                        <Input
                          value={tempAlias}
                          onChange={(e) => setTempAlias(e.target.value)}
                          className="text-2xl font-semibold"
                          placeholder="Enter your display name"
                        />
                        <Button
                          onClick={handleSaveAlias}
                          size="sm"
                          className="bg-green-500 hover:bg-green-600">
                          <Save className="h-4 w-4" />
                        </Button>
                        <Button
                          onClick={handleCancelAlias}
                          variant="outline"
                          size="sm">
                          <X className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <h2 className="text-2xl text-gray-800">
                          {displayName}
                        </h2>
                        <Button
                          onClick={() => setEditingAlias(true)}
                          variant="outline"
                          size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </>
                    )}
                  </div>
                  <p className="text-gray-600">
                    Tournament Participant ({currentUser})
                  </p>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Trophy className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-600">
                    {player.points}
                  </div>
                  <div className="text-sm text-gray-600">Total Points</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-600">
                    {player.correctPredictions}
                  </div>
                  <div className="text-sm text-gray-600">
                    Correct Predictions
                  </div>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <User className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-600">
                    {Math.round(
                      (player.correctPredictions / player.totalPredictions) *
                        100
                    )}
                    %
                  </div>
                  <div className="text-sm text-gray-600">Accuracy Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Wagers Section */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl text-gray-800">
                  My Tournament Wagers
                </CardTitle>
                {!isAddingWager && (
                  <Button
                    onClick={() => setIsAddingWager(true)}
                    className="bg-blue-500 hover:bg-blue-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Wager
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {/* Existing Wagers */}
              {player.wagers && player.wagers.length > 0 ? (
                <div className="space-y-4 mb-6">
                  {player.wagers.map((wager) => (
                    <div
                      key={wager.id}
                      className="border rounded-lg p-4 bg-white shadow-sm">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-start gap-4">
                            {wager.image && (
                              <img
                                src={wager.image}
                                alt={wager.name}
                                className="w-16 h-16 object-cover rounded-lg border"
                              />
                            )}
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg text-gray-800">
                                {wager.name}
                              </h3>
                              <p className="text-gray-600 mt-1">
                                {wager.description}
                              </p>
                              <div className="flex items-center gap-4 mt-3">
                                <span className="text-sm bg-blue-100 text-blue-700 px-2 py-1 rounded">
                                  ${wager.price}
                                </span>
                                <span className="text-sm text-gray-500">
                                  {wager.motivation}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2 ml-4">
                          <Button
                            onClick={() => handleEditWager(wager)}
                            variant="outline"
                            size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => handleDeleteWager(wager.id)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                !isAddingWager && (
                  <div className="text-center py-8 text-gray-500">
                    <Trophy className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>
                      No wagers set yet. Add your first wager to make the
                      tournament more exciting!
                    </p>
                  </div>
                )
              )}

              {/* Add/Edit Wager Form */}
              {isAddingWager && (
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4 border-t pt-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      {editingWager ? "Edit Wager" : "Add New Wager"}
                    </h3>

                    <FormField
                      control={form.control}
                      name="name"
                      rules={{ required: "Wager name is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Wager Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="e.g., Dinner at Fancy Restaurant"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="description"
                      rules={{ required: "Description is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe what the wager involves..."
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="price"
                      rules={{
                        required: "Price is required",
                        min: { value: 1, message: "Price must be at least $1" },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Estimated Value ($)</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="0"
                              {...field}
                              onChange={(e) =>
                                field.onChange(Number(e.target.value))
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="motivation"
                      rules={{ required: "Motivation is required" }}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Why this wager?</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="What makes this wager exciting for you?"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Image Upload */}
                    <FormItem>
                      <FormLabel>Wager Image (Optional)</FormLabel>
                      <div className="space-y-4">
                        {imagePreview ? (
                          <div className="relative inline-block">
                            <img
                              src={imagePreview}
                              alt="Wager preview"
                              className="w-32 h-32 object-cover rounded-lg border"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                              onClick={removeImage}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                            <p className="text-sm text-gray-500 mb-2">
                              Upload an image of your wager item
                            </p>
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                              id="image-upload"
                            />
                            <label htmlFor="image-upload">
                              <Button
                                type="button"
                                variant="outline"
                                className="cursor-pointer"
                                asChild>
                                <span>Choose Image</span>
                              </Button>
                            </label>
                          </div>
                        )}
                      </div>
                    </FormItem>

                    <div className="flex gap-3 pt-4">
                      <Button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-600">
                        {editingWager ? "Update Wager" : "Add Wager"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancelForm}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </Form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
