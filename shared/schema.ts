// Shared types for external service communication
export interface Team {
  name: string;
  shortName: string;
  colors: string[];
}

export interface WisdomRequest {
  teamName: string;
  responseType: ResponseType;
}

export interface WisdomResponse {
  wisdom: string[];
  teamName: string;
  responseType: ResponseType;
}

export interface AflResultsResponse {
  results: MatchResult[];
  lastUpdated: string;
}

export interface MatchResult {
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  venue: string;
  round: string;
  date: string;
}

export type ResponseType = "season_prospects" | "last_match_result" | "injury_issues";