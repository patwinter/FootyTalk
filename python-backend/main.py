from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Literal
import random
from datetime import datetime

app = FastAPI(title="AFL Wisdom Service", description="External service for generating AFL commentary wisdom")

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data models
ResponseType = Literal["season_prospects", "last_match_result", "injury_issues"]

class Team(BaseModel):
    name: str
    shortName: str
    colors: List[str]

class WisdomRequest(BaseModel):
    teamName: str
    responseType: ResponseType

class WisdomResponse(BaseModel):
    wisdom: List[str]
    teamName: str
    responseType: ResponseType

class MatchResult(BaseModel):
    homeTeam: str
    awayTeam: str
    homeScore: int
    awayScore: int
    venue: str
    round: str
    date: str

class AflResultsResponse(BaseModel):
    results: List[MatchResult]
    lastUpdated: str

# Static AFL teams data
AFL_TEAMS = [
    Team(name="Adelaide Crows", shortName="ADE", colors=["#012B5C", "#FFD100", "#FF1F00"]),
    Team(name="Brisbane Lions", shortName="BL", colors=["#722F37", "#FFD100", "#004488"]),
    Team(name="Carlton Blues", shortName="CAR", colors=["#002B5C", "#FFFFFF"]),
    Team(name="Collingwood Magpies", shortName="COL", colors=["#000000", "#FFFFFF"]),
    Team(name="Essendon Bombers", shortName="ESS", colors=["#CC2E2D", "#000000"]),
    Team(name="Fremantle Dockers", shortName="FRE", colors=["#2E0C7A", "#FFFFFF"]),
    Team(name="Geelong Cats", shortName="GEE", colors=["#0F1B3C", "#FFFFFF"]),
    Team(name="Gold Coast Suns", shortName="GCS", colors=["#FFD100", "#FF1F00"]),
    Team(name="Greater Western Sydney Giants", shortName="GWS", colors=["#FF6600", "#000000"]),
    Team(name="Hawthorn Hawks", shortName="HAW", colors=["#4A2C17", "#FFD100"]),
    Team(name="Melbourne Demons", shortName="MEL", colors=["#CC2E2D", "#002B5C"]),
    Team(name="North Melbourne Kangaroos", shortName="NM", colors=["#012B5C", "#FFFFFF"]),
    Team(name="Port Adelaide Power", shortName="PA", colors=["#00FFFF", "#000000"]),
    Team(name="Richmond Tigers", shortName="RIC", colors=["#FFD100", "#000000"]),
    Team(name="St Kilda Saints", shortName="STK", colors=["#CC2E2D", "#000000", "#FFFFFF"]),
    Team(name="Sydney Swans", shortName="SYD", colors=["#CC2E2D", "#FFFFFF"]),
    Team(name="West Coast Eagles", shortName="WCE", colors=["#012B5C", "#FFD100"]),
    Team(name="Western Bulldogs", shortName="WB", colors=["#CC2E2D", "#FFFFFF", "#002B5C"])
]

# Wisdom templates organized by response type
WISDOM_TEMPLATES = {
    "season_prospects": {
        "positive": [
            "The thing about {team}, they always know how to rebuild. This season could be their breakthrough year if {player} stays fit.",
            "Did you see that preseason form from {team}? If they can maintain that intensity, finals are definitely on the cards.",
            "I tell you what, {team} has been quietly building something special. Mark my words, they'll surprise a few teams this year.",
            "You know what's different about {team} this season? They've finally got the right mix of youth and experience.",
            "The smart money's on {team} making a real statement this year. Their list looks the strongest it's been in ages."
        ],
        "neutral": [
            "The thing about {team}, they're always one season away from being competitive. This year feels make or break.",
            "Did you see that {team} list? On paper it looks good, but footy's not played on paper, is it?",
            "Fair dinkum, {team} could go either way this season. They've got the talent, but do they have the heart?",
            "You never quite know what you're going to get with {team}. Could be finals, could be wooden spoon.",
            "The jury's still out on {team}. One good preseason doesn't make a premiership contender."
        ],
        "negative": [
            "The problem with {team} is they always try to walk it in. Until they learn to play tough footy, they'll struggle.",
            "Did you see that ludicrous performance from {team} last year? What was the coach thinking with that game plan?",
            "I hate to say it, but {team} looks like they're rebuilding again. Could be a long season for their supporters.",
            "The thing about {team}, they always seem to go backwards just when you think they're improving.",
            "Fair dinkum, {team} needs a reality check. Their list just isn't up to AFL standard at the moment."
        ]
    },
    "last_match_result": {
        "win": [
            "Did you see that ludicrous display from {team}? Absolutely steamrolled their opponents! {player} was everywhere.",
            "The thing about {team}, when they're on, they're unstoppable. That was a proper footy clinic out there.",
            "Fair dinkum, {team} looked like they were playing a different sport. Class is permanent, form is temporary.",
            "You beauty! {team} turned it on when it mattered. That's the kind of footy that wins premierships.",
            "I tell you what, {team} sent a message to the competition with that performance. Pure domination."
        ],
        "loss": [
            "Did you see that ludicrous display from {team}? What was the coach thinking with that game plan?",
            "The problem with {team} is they always try to walk it in. Cost them the match again.",
            "Fair dinkum, {team} looked like they'd never seen a football before. Absolutely shocking.",
            "The thing about {team}, they always find a way to snatch defeat from the jaws of victory.",
            "I can't believe {team} let that slip. They had it in the bag and threw it away in the last quarter."
        ],
        "close": [
            "What a thriller! {team} were lucky to get away with that one. Heart attack material for the supporters.",
            "The thing about {team}, they love to do it the hard way. Nearly gave their fans a heart attack.",
            "Fair dinkum, that was too close for comfort. {team} will need to be better than that come finals.",
            "Did you see that? {team} proved they've got the ticker when the pressure's on.",
            "I tell you what, {team} showed real character to get over the line. That's what separates the good teams from the great ones."
        ]
    },
    "injury_issues": {
        "concern": [
            "The thing about {team}, they always seem to have injury troubles at the worst possible time. {player}'s knee is a real worry.",
            "Did you see that injury list for {team}? At this rate, they'll be fielding the reserves team by round 10.",
            "Fair dinkum, {team} can't catch a break with injuries. Their medical department needs a serious review.",
            "I tell you what, {team}'s injury woes are becoming a pattern. Something's not right with their conditioning program.",
            "The problem with {team} is their best players are always in the treatment room. Can't win matches from the physio table."
        ],
        "hopeful": [
            "The good news for {team} is their injured players are all coming back soon. Could be a blessing in disguise.",
            "Did you see {player} at training? Looks like {team} might get their star back sooner than expected.",
            "The thing about {team}, they've used these injuries to blood some young talent. Silver lining and all that.",
            "Fair dinkum, {team} has been managing their injury list really well. Credit where credit's due.",
            "I tell you what, {team}'s depth is being tested, but they're holding up better than expected."
        ]
    }
}

AFL_PLAYERS = [
    "Dustin Martin", "Patrick Dangerfield", "Marcus Bontempelli", "Jeremy Cameron", 
    "Lance Franklin", "Nat Fyfe", "Clayton Oliver", "Christian Petracca", 
    "Jack Macrae", "Lachie Neale", "Max Gawn", "Tom Mitchell", "Gary Ablett Jr.",
    "Touk Miller", "Andrew Brayshaw", "Jordan De Goey", "Charlie Curnow",
    "Nick Daicos", "Isaac Heeney", "Zak Butters"
]

@app.get("/")
async def root():
    return {"message": "AFL Wisdom Service - External Backend"}

@app.get("/api/teams", response_model=List[Team])
async def get_teams():
    """Get all AFL teams"""
    return AFL_TEAMS

@app.post("/api/wisdom/generate", response_model=WisdomResponse)
async def generate_wisdom(request: WisdomRequest):
    """Generate AFL wisdom based on team and response type"""
    
    # Validate team exists
    team_names = [team.name for team in AFL_TEAMS]
    if request.teamName not in team_names:
        raise HTTPException(status_code=404, detail="Team not found")
    
    templates = WISDOM_TEMPLATES.get(request.responseType)
    if not templates:
        raise HTTPException(status_code=400, detail=f"Unsupported response type: {request.responseType}")
    
    wisdom = []
    
    # Generate wisdom based on response type
    if request.responseType == "season_prospects":
        # Mix of positive, neutral, and negative prospects
        selected_templates = (
            templates["positive"][:2] + 
            templates["neutral"][:1] + 
            templates["negative"][:1]
        )
    elif request.responseType == "last_match_result":
        # Simulate random match result
        result_types = ["win", "loss", "close"]
        result = random.choice(result_types)
        selected_templates = templates[result][:3]
    elif request.responseType == "injury_issues":
        # Mix of concern and hopeful
        selected_templates = (
            templates["concern"][:2] + 
            templates["hopeful"][:2]
        )
    
    # Generate wisdom by replacing placeholders
    for template in selected_templates:
        player = random.choice(AFL_PLAYERS)
        wisdom_text = template.replace("{team}", request.teamName).replace("{player}", player)
        wisdom.append(wisdom_text)
    
    # Shuffle for variety
    random.shuffle(wisdom)
    
    return WisdomResponse(
        wisdom=wisdom[:4],  # Return 4 pieces of wisdom
        teamName=request.teamName,
        responseType=request.responseType
    )

@app.get("/api/afl-results", response_model=AflResultsResponse)
async def get_afl_results():
    """Get latest AFL results"""
    
    # Mock AFL results - in real world this would call AFL API or scrape data
    mock_results = [
        MatchResult(
            homeTeam="Richmond Tigers",
            awayTeam="Collingwood Magpies", 
            homeScore=95,
            awayScore=87,
            venue="MCG",
            round="Round 15",
            date="2024-07-06"
        ),
        MatchResult(
            homeTeam="Geelong Cats",
            awayTeam="Hawthorn Hawks",
            homeScore=112,
            awayScore=78,
            venue="GMHBA Stadium",
            round="Round 15", 
            date="2024-07-06"
        ),
        MatchResult(
            homeTeam="Sydney Swans",
            awayTeam="Brisbane Lions",
            homeScore=89,
            awayScore=92,
            venue="SCG",
            round="Round 15",
            date="2024-07-07"
        ),
        MatchResult(
            homeTeam="Carlton Blues",
            awayTeam="Essendon Bombers",
            homeScore=101,
            awayScore=98,
            venue="MCG",
            round="Round 15",
            date="2024-07-07"
        ),
        MatchResult(
            homeTeam="West Coast Eagles", 
            awayTeam="Fremantle Dockers",
            homeScore=67,
            awayScore=84,
            venue="Optus Stadium",
            round="Round 15",
            date="2024-07-07"
        )
    ]
    
    return AflResultsResponse(
        results=mock_results,
        lastUpdated=datetime.now().isoformat()
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)