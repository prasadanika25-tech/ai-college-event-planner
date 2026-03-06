from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# ✅ CORS FIX (very important for frontend connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allows frontend to connect
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Event model
class Event(BaseModel):
    name: str
    date: str
    budget: int
    venue: str


@app.get("/")
def home():
    return {"message": "AI College Event Planner is running 🚀"}


@app.post("/create-event")
def create_event(event: Event):

    # 🔹 Simulated AI response (since free plan has no API quota)
    return {
        "Event Name": event.name,
        "Date": event.date,
        "Venue": event.venue,
        "Budget Allocation": {
            "Decorations": int(event.budget * 0.3),
            "Food & Snacks": int(event.budget * 0.4),
            "Marketing": int(event.budget * 0.2),
            "Miscellaneous": int(event.budget * 0.1),
        },
        "Schedule": [
            "10:00 AM - Venue Setup",
            "12:00 PM - Guest Arrival",
            "01:00 PM - Event Activities",
            "04:00 PM - Food & Networking",
            "06:00 PM - Closing Ceremony"
        ],
        "Task Checklist": [
            "Book venue",
            "Arrange catering",
            "Design posters",
            "Invite speakers",
            "Setup sound system"
        ],
        "Status": "AI Plan Generated Successfully (Simulated AI 🤖)"
    }
