import { useState, useRef, useEffect } from "react";
import { Leaf, Send, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ProfileForm, { UserProfile } from "@/components/ProfileForm";
import ChatMessage from "@/components/ChatMessage";
import { streamChat, Msg } from "@/lib/streamChat";
import { toast } from "sonner";

const buildProfileMessage = (p: UserProfile): string => {
  const bmi = (parseFloat(p.weight) / Math.pow(parseFloat(p.height) / 100, 2)).toFixed(1);
  return `Please generate a personalized diet plan for me based on:
- Age: ${p.age}
- Gender: ${p.gender}
- Height: ${p.height} cm
- Weight: ${p.weight} kg
- BMI: ${bmi}
- Activity Level: ${p.activityLevel}
- Goal: ${p.goal}
- Diet Preference: ${p.dietPreference}
- Budget: ${p.budget || "medium"}
- Food Preference: ${p.foodPreference || "balanced"}
- Allergies/Restrictions: ${p.allergies || "None"}
- Medical Conditions: ${p.conditions || "None"}`;
};

const Index = () => {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [profileSubmitted, setProfileSubmitted] = useState(false);
  const [followUp, setFollowUp] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessages = async (allMessages: Msg[]) => {
    setIsLoading(true);
    let assistantSoFar = "";

    const upsert = (chunk: string) => {
      assistantSoFar += chunk;
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last?.role === "assistant") {
          return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantSoFar } : m);
        }
        return [...prev, { role: "assistant", content: assistantSoFar }];
      });
    };

    try {
      await streamChat({ messages: allMessages, onDelta: upsert, onDone: () => setIsLoading(false) });
    } catch (e: any) {
      setIsLoading(false);
      toast.error(e.message || "Something went wrong");
    }
  };

  const handleProfileSubmit = (profile: UserProfile) => {
    const userMsg: Msg = { role: "user", content: buildProfileMessage(profile) };
    setMessages([userMsg]);
    setProfileSubmitted(true);
    sendMessages([userMsg]);
  };

  const handleFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUp.trim() || isLoading) return;
    const userMsg: Msg = { role: "user", content: followUp.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setFollowUp("");
    sendMessages(newMessages);
  };

  const handleReset = () => {
    setMessages([]);
    setProfileSubmitted(false);
    setFollowUp("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Leaf className="w-4 h-4 text-primary-foreground" />
            </div>
            <h1 className="font-display font-bold text-lg text-foreground">NutriPlan AI</h1>
          </div>
          {profileSubmitted && (
            <Button variant="ghost" size="sm" onClick={handleReset} className="text-muted-foreground">
              <RotateCcw className="w-4 h-4 mr-1" /> New Plan
            </Button>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        {!profileSubmitted ? (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="font-display font-bold text-2xl text-foreground">Your Personal Diet Planner</h2>
              <p className="text-muted-foreground text-sm max-w-md mx-auto">
                Fill in your details below and our AI will create a customized diet plan tailored to your goals, preferences, and health needs.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
              <ProfileForm onSubmit={handleProfileSubmit} isLoading={isLoading} />
            </div>
          </div>
        ) : (
          <div className="space-y-4 pb-24">
            {messages.map((msg, i) => (
              <ChatMessage key={i} role={msg.role} content={msg.content} />
            ))}
            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                  <Leaf className="w-4 h-4" />
                </div>
                <div className="bg-card border border-border rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        )}
      </main>

      {/* Follow-up input */}
      {profileSubmitted && (
        <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-sm border-t border-border">
          <form onSubmit={handleFollowUp} className="max-w-3xl mx-auto px-4 py-3 flex gap-2">
            <Input
              placeholder="Ask a follow-up... e.g., 'swap chicken for fish' or 'make it vegan'"
              value={followUp}
              onChange={(e) => setFollowUp(e.target.value)}
              disabled={isLoading}
              className="flex-1"
            />
            <Button type="submit" disabled={isLoading || !followUp.trim()} size="icon" className="bg-primary text-primary-foreground">
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Index;
