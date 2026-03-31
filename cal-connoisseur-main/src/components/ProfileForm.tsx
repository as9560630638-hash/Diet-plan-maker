import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export interface UserProfile {
  age: string;
  gender: string;
  height: string;
  weight: string;
  activityLevel: string;
  goal: string;
  dietPreference: string;
  budget: string;
  foodPreference: string;
  allergies: string;
  conditions: string;
}

interface ProfileFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

const ProfileForm = ({ onSubmit, isLoading }: ProfileFormProps) => {
  const [profile, setProfile] = useState<UserProfile>({
    age: "",
    gender: "",
    height: "",
    weight: "",
    activityLevel: "",
    goal: "",
    dietPreference: "",
    budget: "",
    foodPreference: "",
    allergies: "",
    conditions: "",
  });

  const update = (key: keyof UserProfile, value: string) =>
    setProfile((p) => ({ ...p, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.age || !profile.gender || !profile.height || !profile.weight || !profile.activityLevel || !profile.goal || !profile.dietPreference) return;
    onSubmit(profile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Age</Label>
          <Input type="number" placeholder="25" value={profile.age} onChange={(e) => update("age", e.target.value)} required />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Gender</Label>
          <Select value={profile.gender} onValueChange={(v) => update("gender", v)}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Height (cm)</Label>
          <Input type="number" placeholder="170" value={profile.height} onChange={(e) => update("height", e.target.value)} required />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Weight (kg)</Label>
          <Input type="number" placeholder="70" value={profile.weight} onChange={(e) => update("weight", e.target.value)} required />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Activity Level</Label>
          <Select value={profile.activityLevel} onValueChange={(v) => update("activityLevel", v)}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="sedentary">Sedentary</SelectItem>
              <SelectItem value="moderate">Moderate</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="athlete">Athlete</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Goal</Label>
          <Select value={profile.goal} onValueChange={(v) => update("goal", v)}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="fat-loss">Fat Loss</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Diet</Label>
          <Select value={profile.dietPreference} onValueChange={(v) => update("dietPreference", v)}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="vegetarian">Vegetarian</SelectItem>
              <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
              <SelectItem value="eggetarian">Eggetarian</SelectItem>
              <SelectItem value="vegan">Vegan</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Budget</Label>
          <Select value={profile.budget} onValueChange={(v) => update("budget", v)}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Food Pref</Label>
          <Select value={profile.foodPreference} onValueChange={(v) => update("foodPreference", v)}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="balanced">Balanced</SelectItem>
              <SelectItem value="high-protein">High Protein</SelectItem>
              <SelectItem value="low-sugar">Low Sugar</SelectItem>
              <SelectItem value="high-carb">High Carb</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Allergies / Restrictions</Label>
        <Input placeholder="e.g., nuts, gluten, dairy" value={profile.allergies} onChange={(e) => update("allergies", e.target.value)} />
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Medical Conditions (optional)</Label>
        <Textarea placeholder="e.g., diabetes, PCOS, thyroid" value={profile.conditions} onChange={(e) => update("conditions", e.target.value)} rows={2} />
      </div>

      <Button type="submit" disabled={isLoading} className="w-full bg-primary text-primary-foreground font-display font-semibold text-base h-12">
        {isLoading ? "Generating..." : "🥗 Generate My Diet Plan"}
      </Button>
    </form>
  );
};

export default ProfileForm;
