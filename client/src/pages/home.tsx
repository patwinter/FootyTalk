import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { aflWisdomClient, mockExternalServiceResponses } from "@/lib/externalApiClient";
import { Team, WisdomRequest, WisdomResponse, AflResultsResponse, ResponseType } from "@shared/schema";
import { TrendingUp, AlertTriangle, Trophy, Copy, Share2, RefreshCw, Calendar, Users } from "lucide-react";

export default function Home() {
  const [selectedTeam, setSelectedTeam] = useState<string>("");
  const [selectedResponseType, setSelectedResponseType] = useState<ResponseType>("season_prospects");
  const [wisdom, setWisdom] = useState<WisdomResponse | null>(null);
  
  const { toast } = useToast();

  // Fetch AFL teams from external service
  const { data: teams, isLoading: teamsLoading } = useQuery<Team[]>({
    queryKey: ["external-teams"],
    queryFn: async () => {
      try {
        // Try to call external Python service
        return await aflWisdomClient.get<Team[]>("/api/teams");
      } catch (error) {
        // Fallback to mock data when external service unavailable
        console.log("Using mock data for teams - external service unavailable");
        return mockExternalServiceResponses.teams;
      }
    },
  });

  // Fetch latest AFL results from external service  
  const { data: aflResults, isLoading: resultsLoading } = useQuery<AflResultsResponse>({
    queryKey: ["external-afl-results"],
    queryFn: async () => {
      try {
        // Try to call external Python service
        return await aflWisdomClient.get<AflResultsResponse>("/api/afl-results");
      } catch (error) {
        // Fallback to mock data when external service unavailable
        console.log("Using mock data for AFL results - external service unavailable");
        return mockExternalServiceResponses.aflResults;
      }
    },
  });

  // Generate wisdom mutation calling external service
  const generateWisdomMutation = useMutation({
    mutationFn: async (data: WisdomRequest) => {
      try {
        // Try to call external Python service
        return await aflWisdomClient.post<WisdomRequest, WisdomResponse>("/api/wisdom/generate", data);
      } catch (error) {
        // Fallback to mock generation when external service unavailable
        console.log("Using mock wisdom generation - external service unavailable");
        return mockExternalServiceResponses.generateWisdom(data.teamName, data.responseType);
      }
    },
    onSuccess: (data) => {
      setWisdom(data);
      toast({
        title: "Wisdom Generated!",
        description: "Your AFL insights have been generated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate wisdom. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGenerateWisdom = () => {
    if (!selectedTeam) {
      toast({
        title: "Team Required",
        description: "Please select your AFL team first.",
        variant: "destructive",
      });
      return;
    }

    generateWisdomMutation.mutate({
      teamName: selectedTeam,
      responseType: selectedResponseType,
    });
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied!",
        description: "Wisdom copied to clipboard.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy to clipboard.",
        variant: "destructive",
      });
    }
  };

  const getResponseTypeIcon = (responseType: ResponseType) => {
    switch (responseType) {
      case "season_prospects": return <TrendingUp className="h-5 w-5" />;
      case "last_match_result": return <Trophy className="h-5 w-5" />;
      case "injury_issues": return <AlertTriangle className="h-5 w-5" />;
      default: return <TrendingUp className="h-5 w-5" />;
    }
  };

  const getResponseTypeLabel = (responseType: ResponseType) => {
    switch (responseType) {
      case "season_prospects": return "Season Prospects";
      case "last_match_result": return "Last Match Result";
      case "injury_issues": return "Injury Issues";
      default: return "Unknown";
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Cartoon AFL Football */}
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <svg width="160" height="120" viewBox="0 0 160 120" className="drop-shadow-lg">
                {/* Shadow/Base */}
                <ellipse cx="82" cy="115" rx="50" ry="8" fill="#000000" opacity="0.2"/>
                
                {/* AFL Football body with gradient */}
                <defs>
                  <radialGradient id="ballGradient" cx="0.3" cy="0.3" r="0.8">
                    <stop offset="0%" stopColor="#FF6B6B"/>
                    <stop offset="70%" stopColor="#E53E3E"/>
                    <stop offset="100%" stopColor="#C53030"/>
                  </radialGradient>
                  <filter id="ballShadow">
                    <feDropShadow dx="3" dy="6" stdDeviation="4" floodOpacity="0.3"/>
                  </filter>
                </defs>
                
                <ellipse cx="80" cy="60" rx="70" ry="45" fill="url(#ballGradient)" 
                         stroke="#B91C1C" strokeWidth="1" filter="url(#ballShadow)" 
                         className="animate-bounce"/>
                
                {/* Main seam line */}
                <path d="M 25 60 Q 80 45 135 60 Q 80 75 25 60" fill="none" stroke="#FFFFFF" 
                      strokeWidth="3" strokeLinecap="round" className="animate-bounce"/>
                
                {/* Side seam details */}
                <path d="M 25 60 Q 35 55 45 60 Q 35 65 25 60" fill="none" stroke="#FFFFFF" 
                      strokeWidth="2" className="animate-bounce"/>
                <path d="M 115 60 Q 125 55 135 60 Q 125 65 115 60" fill="none" stroke="#FFFFFF" 
                      strokeWidth="2" className="animate-bounce"/>
                
                {/* Stitching dots */}
                <circle cx="40" cy="60" r="1.5" fill="#FFFFFF" className="animate-bounce"/>
                <circle cx="60" cy="53" r="1.5" fill="#FFFFFF" className="animate-bounce"/>
                <circle cx="100" cy="53" r="1.5" fill="#FFFFFF" className="animate-bounce"/>
                <circle cx="120" cy="60" r="1.5" fill="#FFFFFF" className="animate-bounce"/>
                <circle cx="100" cy="67" r="1.5" fill="#FFFFFF" className="animate-bounce"/>
                <circle cx="60" cy="67" r="1.5" fill="#FFFFFF" className="animate-bounce"/>
                
                {/* Eyes with more character */}
                <g className="animate-bounce">
                  <circle cx="60" cy="40" r="12" fill="#FFFFFF" stroke="#DDD" strokeWidth="1"/>
                  <circle cx="100" cy="40" r="12" fill="#FFFFFF" stroke="#DDD" strokeWidth="1"/>
                  <circle cx="60" cy="40" r="8" fill="#2D3748"/>
                  <circle cx="100" cy="40" r="8" fill="#2D3748"/>
                  <circle cx="62" cy="37" r="3" fill="#FFFFFF"/>
                  <circle cx="102" cy="37" r="3" fill="#FFFFFF"/>
                  <circle cx="63" cy="39" r="1" fill="#FFFFFF"/>
                  <circle cx="103" cy="39" r="1" fill="#FFFFFF"/>
                </g>
                
                {/* Expressive eyebrows */}
                <path d="M 50 25 Q 60 20 70 25" fill="none" stroke="#2D3748" strokeWidth="3" 
                      strokeLinecap="round" className="animate-bounce"/>
                <path d="M 90 25 Q 100 20 110 25" fill="none" stroke="#2D3748" strokeWidth="3" 
                      strokeLinecap="round" className="animate-bounce"/>
                
                {/* Happy smile */}
                <path d="M 65 85 Q 80 95 95 85" fill="none" stroke="#2D3748" strokeWidth="3" 
                      strokeLinecap="round" className="animate-bounce"/>
                
                {/* Cheek blush */}
                <ellipse cx="45" cy="65" rx="8" ry="5" fill="#FF9999" opacity="0.6" className="animate-bounce"/>
                <ellipse cx="115" cy="65" rx="8" ry="5" fill="#FF9999" opacity="0.6" className="animate-bounce"/>
              </svg>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-retro-blue mb-2">
            BluffBall.com.au
          </h1>
          <p className="text-lg text-retro-blue/80 font-medium">
            The thing about AFL, they always try to walk it in.
          </p>
          <div className="mt-4 text-sm text-retro-blue/60 font-medium flex items-center justify-center">
            <Calendar className="mr-2 h-4 w-4" />
            Inspired by classic 2008 footy banter
          </div>
        </div>
      </header>

      <main className="px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Team Selection Card */}
          <Card className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 mb-8 shadow-retro-lg border border-white/50">
            <CardContent className="p-0">
              <h2 className="text-2xl font-semibold text-retro-blue mb-6 flex items-center">
                <Users className="mr-3 text-retro-green" />
                Generate AFL Wisdom
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-retro-blue mb-3">
                    Your AFL Team
                  </label>
                  <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                    <SelectTrigger className="w-full h-12 bg-white border-2 border-gray-200 rounded-xl focus:border-retro-green focus:ring-2 focus:ring-retro-green/20 text-retro-blue font-medium">
                      <SelectValue placeholder="Select your AFL team..." />
                    </SelectTrigger>
                    <SelectContent>
                      {teamsLoading ? (
                        <div className="p-4">
                          <Skeleton className="h-4 w-full mb-2" />
                          <Skeleton className="h-4 w-full mb-2" />
                          <Skeleton className="h-4 w-full" />
                        </div>
                      ) : (
                        teams?.map((team) => (
                          <SelectItem key={team.name} value={team.name}>
                            {team.name}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-retro-blue mb-3">
                    Wisdom Type
                  </label>
                  <Select value={selectedResponseType} onValueChange={(value) => setSelectedResponseType(value as ResponseType)}>
                    <SelectTrigger className="w-full h-12 bg-white border-2 border-gray-200 rounded-xl focus:border-retro-green focus:ring-2 focus:ring-retro-green/20 text-retro-blue font-medium">
                      <SelectValue placeholder="Select wisdom type..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="season_prospects">
                        <div className="flex items-center">
                          <TrendingUp className="mr-2 h-4 w-4" />
                          Season Prospects
                        </div>
                      </SelectItem>
                      <SelectItem value="last_match_result">
                        <div className="flex items-center">
                          <Trophy className="mr-2 h-4 w-4" />
                          Last Match Result
                        </div>
                      </SelectItem>
                      <SelectItem value="injury_issues">
                        <div className="flex items-center">
                          <AlertTriangle className="mr-2 h-4 w-4" />
                          Injury Issues
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleGenerateWisdom}
                disabled={generateWisdomMutation.isPending || !selectedTeam}
                className="mt-8 w-full bg-retro-green hover:bg-retro-green/90 text-white font-semibold py-4 px-6 rounded-xl h-auto shadow-lg hover:shadow-xl transition-all duration-200"
              >
                {generateWisdomMutation.isPending ? (
                  <>
                    <div className="animate-spin mr-3 h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                    Generating Wisdom...
                  </>
                ) : (
                  <>
                    {getResponseTypeIcon(selectedResponseType)}
                    <span className="ml-3">Generate {getResponseTypeLabel(selectedResponseType)}</span>
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Generated Wisdom Display */}
          {wisdom && (
            <Card className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 mb-8 shadow-retro-lg border border-white/50">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="flex items-center text-retro-blue">
                  {getResponseTypeIcon(wisdom.responseType)}
                  <span className="ml-3">{getResponseTypeLabel(wisdom.responseType)} - {wisdom.teamName}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-4">
                  {wisdom.wisdom.map((wisdomText, index) => (
                    <div key={index} className="bg-retro-green/10 border-l-4 border-retro-green rounded-lg p-4">
                      <p className="text-retro-blue font-medium leading-relaxed mb-3">
                        "{wisdomText}"
                      </p>
                      <div className="flex justify-between items-center">
                        <Badge variant="secondary" className="text-xs">
                          Wisdom #{index + 1}
                        </Badge>
                        <Button
                          variant="ghost" 
                          size="sm"
                          onClick={() => copyToClipboard(wisdomText)}
                          className="text-retro-green hover:text-retro-green/80 hover:bg-retro-green/10"
                        >
                          <Copy className="mr-1 h-4 w-4" />
                          Copy
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Latest AFL Results */}
          <Card className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-retro-lg border border-white/50">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="flex items-center justify-between text-retro-blue">
                <div className="flex items-center">
                  <Trophy className="mr-3 text-retro-green" />
                  Latest AFL Results
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => window.location.reload()}
                  className="text-retro-green hover:text-retro-green/80"
                >
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {resultsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-4 w-16" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {aflResults?.results.map((match, index) => (
                    <div key={index} className="flex justify-between items-center p-4 bg-retro-green/5 rounded-lg border border-retro-green/20">
                      <div className="flex-1">
                        <div className="font-medium text-retro-blue">
                          {match.homeTeam} vs {match.awayTeam}
                        </div>
                        <div className="text-sm text-retro-blue/60">
                          {match.venue} • {match.round}
                        </div>
                      </div>
                      <div className="text-center px-4">
                        <div className="font-bold text-retro-blue">
                          {match.homeScore} - {match.awayScore}
                        </div>
                        <div className="text-xs text-retro-blue/60">
                          {new Date(match.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  ))}
                  {aflResults && (
                    <div className="text-center text-xs text-retro-blue/50 mt-4">
                      Last updated: {new Date(aflResults.lastUpdated).toLocaleString()}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}