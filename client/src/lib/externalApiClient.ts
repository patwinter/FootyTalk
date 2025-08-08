// External API client for calling separate backend services
// In production, these would point to deployed Python/Java/.NET services
import { ResponseType } from '@shared/schema';

export const EXTERNAL_API_CONFIG = {
  // Python FastAPI service for AFL wisdom generation
  AFL_WISDOM_SERVICE: "http://localhost:8000",
  // Could be other services like:
  // JAVA_RESULTS_SERVICE: "http://localhost:8080", 
  // DOTNET_STATS_SERVICE: "http://localhost:5001"
};

// External API client with error handling
export class ExternalApiClient {
  private baseUrl: string;

  constructor(serviceUrl: string) {
    this.baseUrl = serviceUrl;
  }

  async get<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.warn(`External service call failed for ${endpoint}:`, error);
      // In production, this would throw or return fallback data
      throw new Error(`External service unavailable: ${endpoint}`);
    }
  }

  async post<T, R>(endpoint: string, data: T): Promise<R> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.warn(`External service call failed for ${endpoint}:`, error);
      // In production, this would throw or return fallback data
      throw new Error(`External service unavailable: ${endpoint}`);
    }
  }
}

// Service instances
export const aflWisdomClient = new ExternalApiClient(EXTERNAL_API_CONFIG.AFL_WISDOM_SERVICE);

// Mock external service responses for demonstration
// In production, these would be removed and real external calls would be made
export const mockExternalServiceResponses = {
  teams: [
    { name: "Adelaide Crows", shortName: "ADE", colors: ["#012B5C", "#FFD100", "#FF1F00"] },
    { name: "Brisbane Lions", shortName: "BL", colors: ["#722F37", "#FFD100", "#004488"] },
    { name: "Carlton Blues", shortName: "CAR", colors: ["#002B5C", "#FFFFFF"] },
    { name: "Collingwood Magpies", shortName: "COL", colors: ["#000000", "#FFFFFF"] },
    { name: "Essendon Bombers", shortName: "ESS", colors: ["#CC2E2D", "#000000"] },
    { name: "Fremantle Dockers", shortName: "FRE", colors: ["#2E0C7A", "#FFFFFF"] },
    { name: "Geelong Cats", shortName: "GEE", colors: ["#0F1B3C", "#FFFFFF"] },
    { name: "Gold Coast Suns", shortName: "GCS", colors: ["#FFD100", "#FF1F00"] },
    { name: "Greater Western Sydney Giants", shortName: "GWS", colors: ["#FF6600", "#000000"] },
    { name: "Hawthorn Hawks", shortName: "HAW", colors: ["#4A2C17", "#FFD100"] },
    { name: "Melbourne Demons", shortName: "MEL", colors: ["#CC2E2D", "#002B5C"] },
    { name: "North Melbourne Kangaroos", shortName: "NM", colors: ["#012B5C", "#FFFFFF"] },
    { name: "Port Adelaide Power", shortName: "PA", colors: ["#00FFFF", "#000000"] },
    { name: "Richmond Tigers", shortName: "RIC", colors: ["#FFD100", "#000000"] },
    { name: "St Kilda Saints", shortName: "STK", colors: ["#CC2E2D", "#000000", "#FFFFFF"] },
    { name: "Sydney Swans", shortName: "SYD", colors: ["#CC2E2D", "#FFFFFF"] },
    { name: "West Coast Eagles", shortName: "WCE", colors: ["#012B5C", "#FFD100"] },
    { name: "Western Bulldogs", shortName: "WB", colors: ["#CC2E2D", "#FFFFFF", "#002B5C"] }
  ],
  
  generateWisdom: (teamName: string, responseType: ResponseType) => {
    const wisdomTemplates = {
      season_prospects: [
        `The thing about ${teamName}, they always know how to rebuild. This season could be their breakthrough year.`,
        `Did you see that preseason form from ${teamName}? If they can maintain that intensity, finals are definitely on the cards.`,
        `I tell you what, ${teamName} has been quietly building something special. Mark my words, they'll surprise a few teams this year.`,
        `The smart money's on ${teamName} making a real statement this year. Their list looks the strongest it's been in ages.`
      ],
      last_match_result: [
        `Did you see that ludicrous display from ${teamName}? Absolutely steamrolled their opponents!`,
        `The thing about ${teamName}, when they're on, they're unstoppable. That was a proper footy clinic out there.`,
        `Fair dinkum, ${teamName} looked like they were playing a different sport. Class is permanent, form is temporary.`,
        `You beauty! ${teamName} turned it on when it mattered. That's the kind of footy that wins premierships.`
      ],
      injury_issues: [
        `The thing about ${teamName}, they always seem to have injury troubles at the worst possible time.`,
        `Did you see that injury list for ${teamName}? At this rate, they'll be fielding the reserves team by round 10.`,
        `Fair dinkum, ${teamName} can't catch a break with injuries. Their medical department needs a serious review.`,
        `The good news for ${teamName} is their injured players are all coming back soon. Could be a blessing in disguise.`
      ]
    };

    const templates = wisdomTemplates[responseType as keyof typeof wisdomTemplates] || wisdomTemplates.season_prospects;
    return {
      wisdom: templates,
      teamName,
      responseType
    };
  },

  aflResults: {
    results: [
      {
        homeTeam: "Richmond Tigers",
        awayTeam: "Collingwood Magpies", 
        homeScore: 95,
        awayScore: 87,
        venue: "MCG",
        round: "Round 15",
        date: "2024-07-06"
      },
      {
        homeTeam: "Geelong Cats",
        awayTeam: "Hawthorn Hawks",
        homeScore: 112,
        awayScore: 78,
        venue: "GMHBA Stadium",
        round: "Round 15", 
        date: "2024-07-06"
      },
      {
        homeTeam: "Sydney Swans",
        awayTeam: "Brisbane Lions",
        homeScore: 89,
        awayScore: 92,
        venue: "SCG",
        round: "Round 15",
        date: "2024-07-07"
      },
      {
        homeTeam: "Carlton Blues",
        awayTeam: "Essendon Bombers",
        homeScore: 101,
        awayScore: 98,
        venue: "MCG",
        round: "Round 15",
        date: "2024-07-07"
      },
      {
        homeTeam: "West Coast Eagles", 
        awayTeam: "Fremantle Dockers",
        homeScore: 67,
        awayScore: 84,
        venue: "Optus Stadium",
        round: "Round 15",
        date: "2024-07-07"
      }
    ],
    lastUpdated: new Date().toISOString()
  }
};