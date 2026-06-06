require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// Proxy AI analysis — keeps API key server-side
app.post('/api/analyze', async (req, res) => {
  try {
    const { answers, domainScores, age } = req.body;
    const apiKey = process.env.GOOGLE_API_KEY;
    
    const prompt = `You are a clinical autism assessment AI. Given these domain scores (0-100 scale) from a ${age} child's assessment:
Social Communication: ${domainScores[0]}%, Repetitive Behavior: ${domainScores[1]}%, Sensory Processing: ${domainScores[2]}%, 
Motor Skills: ${domainScores[3]}%, Emotional Regulation: ${domainScores[4]}%, Sleep: ${domainScores[5]}%, Daily Living: ${domainScores[6]}%.

Provide a brief, warm, parent-friendly analysis in JSON format:
{
  "level": 1|2|3,
  "levelName": "Level X — Severity",
  "summary": "2-3 sentence warm summary for parents",
  "strengths": ["strength1", "strength2"],
  "focusAreas": ["area1", "area2", "area3"],
  "sessionsPerWeek": number,
  "minutesPerSession": number,
  "sensoryProfile": "Hypersensitive|Hyposensitive",
  "motorStatus": "Needs support|Within range",
  "weeklyPlan": {"mon":"activity","tue":"activity",...}
}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, responseMimeType: "application/json" }
      })
    });

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (text) {
      res.json({ success: true, analysis: JSON.parse(text) });
    } else {
      // Fallback analysis
      res.json({ success: true, analysis: getFallbackAnalysis(domainScores) });
    }
  } catch (err) {
    console.error('AI Analysis error:', err.message);
    res.json({ success: true, analysis: getFallbackAnalysis(req.body.domainScores || []) });
  }
});

function getFallbackAnalysis(scores) {
  const avg = scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : 50;
  const level = avg < 30 ? 1 : avg < 60 ? 2 : 3;
  return {
    level,
    levelName: level===1 ? "Level 1 — Mild" : level===2 ? "Level 2 — Moderate" : "Level 3 — Severe",
    summary: level===1 
      ? "Your child shows some areas that could benefit from mild support. With consistent home therapy, great progress is expected."
      : level===2
      ? "Your child may benefit from regular structured therapy. Our plan focuses on building skills across key developmental areas."
      : "Your child would benefit significantly from intensive support. Our comprehensive plan targets all core areas.",
    strengths: ["Shows interest in surroundings", "Responds to familiar faces"],
    focusAreas: ["Social communication", "Sensory regulation", "Daily routines"],
    sessionsPerWeek: level===1 ? 3 : 5,
    minutesPerSession: level===1 ? 20 : level===2 ? 30 : 45,
    sensoryProfile: scores[2] > 50 ? "Hypersensitive" : "Hyposensitive",
    motorStatus: scores[3] > 50 ? "Needs support" : "Within range",
    weeklyPlan: {
      mon: "Sensory play + Eye contact games",
      tue: "Music therapy + Balance exercises",
      wed: "Social stories + Fine motor",
      thu: "Outdoor sensory walk + Rhythm",
      fri: "Pretend play + Communication",
      sat: "Free play + Parent bonding",
      sun: "Rest + Gentle stretching"
    }
  };
}

// Supabase config (safe to send — these are public keys)
app.get('/api/config', (req, res) => {
  res.json({
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseKey: process.env.SUPABASE_ANON_KEY
  });
});

// Serve app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n  🧩 AutiCare India running at http://localhost:${PORT}\n`);
});
