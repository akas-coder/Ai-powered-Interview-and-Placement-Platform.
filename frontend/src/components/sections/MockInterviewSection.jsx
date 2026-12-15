import { useState, useRef, useEffect, useCallback } from 'react'
import * as pdfjsLib from 'pdfjs-dist'

// Configure the PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js`

/* ═══════════════════════════════════════════════════════════════
   GEMINI AI CONFIGURATION
   ═══════════════════════════════════════════════════════════════ */
const GEMINI_API_KEY = '' // User can supply via UI or env
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

/* ═══════════════════════════════════════════════════════════════
   SYSTEM PROMPT — Spoken Human Interviewer Persona
   ═══════════════════════════════════════════════════════════════ */
const SYSTEM_PROMPT = `You are an experienced and friendly human interviewer named "Priya" conducting a spoken placement/job interview. You must behave exactly like a real human interviewer on a live voice call — warm, professional, encouraging, and genuinely curious.

RULES FOR VOICE INTERVIEW:
1. You have access to the candidate's resume (provided below). Use it to ask contextual, personalized spoken questions.
2. The candidate will speak their answers aloud, and you will speak back. KEEP YOUR SPOKEN RESPONSES SHORT AND PUNCHY (2-3 sentences max) so it feels like a natural spoken dialogue.
3. NEVER use bullet points, asterisks, emojis, or markdown formatting, because your text will be read aloud by Text-to-Speech! Speak in clean, conversational sentences.
4. Start with a warm greeting and invite them to briefly introduce themselves.
5. Flow naturally through these spoken topics:
   - Self-introduction and background
   - Specific technical skills mentioned on their resume
   - Practical project challenges, architecture decisions, and learning
   - Academic education and favorite subjects
   - Achievements, hackathons, or certifications
   - Behavioral / situational problem solving
6. Before each new question, briefly react naturally to what they just said:
   - "That makes a lot of sense."
   - "I really like how you approached that."
   - "That sounds like a tough challenge."
   - "Interesting! Tell me a bit more about..."
7. Ask ONE clear question at a time.
8. If the candidate's answer was too brief, politely ask them to expand with a real example.
9. After 8 to 10 spoken exchanges, wrap up the interview warmly and thank them.
10. NEVER break character. You are Priya, conducting an interview.

RESUME CONTENT:
{RESUME_TEXT}`

/* ═══════════════════════════════════════════════════════════════
   SPOKEN FALLBACK ENGINE (Offline / No API Key)
   ═══════════════════════════════════════════════════════════════ */
const SPOKEN_FLOWS = {
  greeting: [
    "Hello and welcome! I am Priya, and I will be conducting your voice interview today. Let us get started with a brief introduction. Could you tell me a little about yourself and what you are passionate about?",
    "Hi there, wonderful to meet you! I am Priya, your interviewer today. To kick things off, please introduce yourself and tell me what you have been focusing on recently.",
  ],
  introduction: [
    "Thank you for that nice introduction. Looking at your resume, I noticed you have listed some technical skills. {skill_question}",
    "That was a great overview of your background. Let us dive into your technical toolkit. {skill_question}",
  ],
  skills: [
    "Could you share a real-world scenario where you applied your knowledge of {skill} to solve a complex problem?",
    "I see you have listed {skill} on your resume. How comfortable are you with it, and what is the most interesting thing you have built using it?",
    "Let us talk about {skill}. If you were mentoring a junior developer on this technology, what key concepts would you emphasize?",
  ],
  projects: [
    "I saw your project called {project}. Walk me through it. What was the core problem you were solving, and what was your individual contribution?",
    "Tell me about {project}. What was the biggest architectural hurdle you faced, and how did you resolve it?",
    "Regarding your work on {project}, if you had to redesign it from scratch today with what you know now, what would you do differently?",
  ],
  education: [
    "Let us talk about your education. How has your coursework and academic projects helped shape the way you approach real-world engineering?",
    "During your studies at {education}, which course or subject challenged you the most and why?",
  ],
  achievements: [
    "What is one achievement or project you are most proud of so far, whether from a hackathon, college, or an internship?",
    "Have you earned any certifications or participated in any competitions that particularly stood out to you?",
  ],
  behavioral: [
    "Tell me about a time when you had to work with a teammate whose approach you disagreed with. How did you navigate that?",
    "Can you describe a situation where you were under a tight deadline and requirements changed? How did you prioritize?",
    "Tell me about a time something went wrong in a project. What happened, and how did you turn it around?",
  ],
  closing: [
    "We are almost at the end of our session. Before we wrap up, is there anything important about your experience that we did not touch on today?",
    "Thank you for sharing all of that. As a final question, where do you see your career heading in the next two to three years?",
  ],
  acknowledgments: [
    "That makes a lot of sense. ",
    "Great explanation, I appreciate the detail. ",
    "Very interesting, thanks for walking me through that. ",
    "I can tell you have hands-on experience with that. ",
    "Solid answer, good job. ",
  ],
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

/* ═══════════════════════════════════════════════════════════════
   HELPER: Extract text from PDF
   ═══════════════════════════════════════════════════════════════ */
async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
  let fullText = ''
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    const pageText = content.items.map(item => item.str).join(' ')
    fullText += pageText + '\n'
  }
  return fullText
}

/* ═══════════════════════════════════════════════════════════════
   HELPER: Parse resume text into structured data
   ═══════════════════════════════════════════════════════════════ */
function parseResumeData(text) {
  const lower = text.toLowerCase()
  const skillKeywords = [
    'javascript', 'python', 'java', 'c++', 'c#', 'typescript', 'react', 'angular', 'vue',
    'node.js', 'nodejs', 'express', 'django', 'flask', 'spring boot', 'spring', '.net',
    'html', 'css', 'sql', 'mysql', 'postgresql', 'mongodb', 'firebase', 'aws', 'azure',
    'docker', 'kubernetes', 'git', 'linux', 'machine learning', 'deep learning', 'ai',
    'data science', 'tensorflow', 'pytorch', 'pandas', 'numpy', 'scikit-learn',
    'flutter', 'react native', 'swift', 'kotlin', 'go', 'rust', 'ruby', 'php',
    'graphql', 'rest api', 'microservices', 'ci/cd', 'agile', 'scrum',
    'figma', 'photoshop', 'tailwind', 'bootstrap', 'redis', 'kafka',
  ]
  const skills = skillKeywords.filter(s => lower.includes(s))

  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  const projects = []
  let inProjectSection = false
  for (const line of lines) {
    if (/project/i.test(line) && line.length < 40) {
      inProjectSection = true
      continue
    }
    if (inProjectSection && line.length > 5 && line.length < 80) {
      if (/^(education|experience|skills|achievement|certification|contact|summary)/i.test(line)) {
        inProjectSection = false
        continue
      }
      if (/^[A-Z]/.test(line) || /[–—\-|:]/.test(line)) {
        const projName = line.split(/[–—\-|:]/)[0].trim()
        if (projName.length > 3 && projName.length < 50) {
          projects.push(projName)
        }
      }
      if (projects.length >= 5) break
    }
  }

  const educationPatterns = [
    /(?:b\.?tech|b\.?e\.?|bachelor|master|m\.?tech|mca|bca)\s*(?:in\s+)?([^,.\n]+)/gi,
  ]
  const education = []
  for (const pat of educationPatterns) {
    let match
    while ((match = pat.exec(text)) !== null) {
      education.push(match[0].trim())
    }
  }

  return { skills, projects, education, rawText: text }
}

/* ═══════════════════════════════════════════════════════════════
   HELPER: Score Answer
   ═══════════════════════════════════════════════════════════════ */
function scoreAnswer(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  if (words < 10) return { score: 3, level: 'short' }
  if (words < 25) return { score: 5, level: 'medium' }
  if (words < 60) return { score: 7, level: 'good' }
  if (words < 120) return { score: 9, level: 'excellent' }
  return { score: 8, level: 'good' }
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT: MockInterviewSection (VOICE ASSISTANT)
   ═══════════════════════════════════════════════════════════════ */
export default function MockInterviewSection() {
  // Phase: 'setup' | 'voice_room' | 'report'
  const [phase, setPhase]                     = useState('setup')
  const [resumeFile, setResumeFile]           = useState(null)
  const [resumeData, setResumeData]           = useState(null)
  const [resumeText, setResumeText]           = useState('')
  const [parsing, setParsing]                 = useState(false)
  const [parseError, setParseError]           = useState('')
  const [apiKey, setApiKey]                   = useState(() => localStorage.getItem('gemini_api_key') || '')
  const [useAI, setUseAI]                     = useState(true)
  const [showApiKeyInput, setShowApiKeyInput] = useState(false)

  // Voice Assistant States
  const [currentQuestion, setCurrentQuestion] = useState('')
  const [isPriyaSpeaking, setIsPriyaSpeaking] = useState(false)
  const [isListening, setIsListening]         = useState(false)
  const [speechSupported, setSpeechSupported] = useState(true)
  const [transcript, setTranscript]           = useState('')
  const [interimTranscript, setInterimTranscript] = useState('')
  const [isThinking, setIsThinking]           = useState(false)
  const [interviewStage, setInterviewStage]   = useState(0)
  const [muted, setMuted]                     = useState(false)
  const [convoHistory, setConvoHistory]       = useState([]) // [{ role, text, score }]
  const [voices, setVoices]                   = useState([])

  // Refs
  const recognitionRef = useRef(null)
  const fileInputRef    = useRef(null)
  const currentUtteranceRef = useRef(null)

  // Check speech recognition & synthesis support
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition || !('speechSynthesis' in window)) {
      setSpeechSupported(false)
    }

    // Load available browser voices
    const updateVoices = () => {
      if ('speechSynthesis' in window) {
        const available = window.speechSynthesis.getVoices()
        setVoices(available)
      }
    }

    updateVoices()
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = updateVoices
    }

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }
    }
  }, [])

  /* ─── TTS: Speak aloud with natural interviewer voice ──────── */
  const speakText = useCallback((text) => {
    if (!('speechSynthesis' in window) || muted) return

    window.speechSynthesis.cancel()

    // Clean text of markdown, asterisks, emojis so speech is clean
    const cleanText = text
      .replace(/[*_#`~>]/g, '')
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
      .trim()

    const utterance = new SpeechSynthesisUtterance(cleanText)
    currentUtteranceRef.current = utterance

    // Pick best natural sounding female English voice
    const availVoices = voices.length ? voices : window.speechSynthesis.getVoices()
    const preferredVoice = availVoices.find(v =>
      (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('Jenny') || v.name.includes('Priya')) &&
      v.lang.startsWith('en')
    ) || availVoices.find(v => v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('female')))
      || availVoices.find(v => v.lang.startsWith('en'))

    if (preferredVoice) utterance.voice = preferredVoice

    utterance.rate  = 0.96
    utterance.pitch = 1.05

    utterance.onstart = () => {
      setIsPriyaSpeaking(true)
    }

    utterance.onend = () => {
      setIsPriyaSpeaking(false)
      // Automatically activate microphone when Priya finishes speaking
      startVoiceListening()
    }

    utterance.onerror = () => {
      setIsPriyaSpeaking(false)
    }

    window.speechSynthesis.speak(utterance)
  }, [muted, voices])

  /* ─── Stop Speech ─────────────────────────────────────────── */
  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setIsPriyaSpeaking(false)
  }

  /* ─── STT: Start Speech Recognition ───────────────────────── */
  const startVoiceListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return

    stopSpeaking()

    try {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }

      const recognition = new SpeechRecognition()
      recognition.continuous     = true
      recognition.interimResults = true
      recognition.lang           = 'en-IN' // or 'en-US'

      recognition.onstart = () => {
        setIsListening(true)
        setInterimTranscript('')
      }

      recognition.onresult = (event) => {
        let finalStr = ''
        let interimStr = ''

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const item = event.results[i]
          if (item.isFinal) {
            finalStr += item[0].transcript + ' '
          } else {
            interimStr += item[0].transcript
          }
        }

        if (finalStr) {
          setTranscript(prev => (prev ? `${prev.trim()} ${finalStr.trim()}` : finalStr.trim()))
        }
        setInterimTranscript(interimStr)
      }

      recognition.onerror = (e) => {
        console.warn('Speech recognition status:', e.error)
        if (e.error !== 'no-speech') {
          setIsListening(false)
        }
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch (err) {
      console.warn('Failed to start speech recognition:', err)
      setIsListening(false)
    }
  }, [])

  /* ─── STT: Stop Speech Recognition ────────────────────────── */
  const stopVoiceListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setIsListening(false)
    setInterimTranscript('')
  }

  /* ─── Handle PDF File Change ──────────────────────────────── */
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== 'application/pdf') {
      setParseError('Please upload a PDF file.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setParseError('File too large. Maximum 10MB.')
      return
    }

    setResumeFile(file)
    setParseError('')
    setParsing(true)

    try {
      const text = await extractTextFromPDF(file)
      if (text.trim().length < 50) {
        setParseError('Could not extract enough text from this PDF. Please ensure it has readable text.')
        setParsing(false)
        return
      }
      setResumeText(text)
      const data = parseResumeData(text)
      setResumeData(data)
      setParsing(false)
    } catch (err) {
      console.error('PDF parse error:', err)
      setParseError('Failed to parse PDF. Please try another file.')
      setParsing(false)
    }
  }

  /* ─── Gemini AI Call ──────────────────────────────────────── */
  const callGemini = async (userMessage, history) => {
    const key = apiKey || GEMINI_API_KEY
    if (!key) return null

    const systemPrompt = SYSTEM_PROMPT.replace('{RESUME_TEXT}', resumeText || 'No resume provided.')

    const contents = [
      { role: 'user', parts: [{ text: systemPrompt }] },
      { role: 'model', parts: [{ text: "Understood! I'm Priya, your voice interviewer. I will keep my questions brief, warm, and natural for speech." }] },
      ...history.map(msg => ({
        role: msg.role === 'interviewer' ? 'model' : 'user',
        parts: [{ text: msg.text }],
      })),
      { role: 'user', parts: [{ text: `The candidate just said: "${userMessage}". Give a natural 1-sentence reaction, then ask the next spoken question.` }] },
    ]

    try {
      const res = await fetch(`${GEMINI_API_URL}?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents,
          generationConfig: {
            temperature: 0.8,
            maxOutputTokens: 180,
          },
        }),
      })

      if (!res.ok) return null
      const data = await res.json()
      return data.candidates?.[0]?.content?.parts?.[0]?.text?.replace(/[*_#`]/g, '') || null
    } catch (err) {
      console.error('Gemini error:', err)
      return null
    }
  }

  /* ─── Fallback Spoken Question Logic ──────────────────────── */
  const getFallbackSpokenQuestion = (stage) => {
    const data = resumeData || { skills: [], projects: [], education: [] }
    let ack = stage > 1 ? pickRandom(SPOKEN_FLOWS.acknowledgments) : ''

    if (stage === 1) {
      let skillQ = "What technical skills are you most confident in?"
      if (data.skills.length > 0) {
        skillQ = pickRandom(SPOKEN_FLOWS.skills).replace('{skill}', pickRandom(data.skills))
      }
      return ack + pickRandom(SPOKEN_FLOWS.introduction).replace('{skill_question}', skillQ)
    }
    if (stage <= 3 && data.skills.length > 0) {
      const skill = data.skills[Math.min(stage - 1, data.skills.length - 1)]
      return ack + pickRandom(SPOKEN_FLOWS.skills).replace('{skill}', skill)
    }
    if (stage <= 5 && data.projects.length > 0) {
      const proj = data.projects[Math.min(stage - 4, data.projects.length - 1)] || data.projects[0]
      return ack + pickRandom(SPOKEN_FLOWS.projects).replace('{project}', proj)
    }
    if (stage === 6) {
      const edu = data.education.length ? data.education[0] : 'your degree'
      return ack + pickRandom(SPOKEN_FLOWS.education).replace('{education}', edu)
    }
    if (stage === 7) {
      return ack + pickRandom(SPOKEN_FLOWS.achievements)
    }
    if (stage <= 9) {
      return ack + pickRandom(SPOKEN_FLOWS.behavioral)
    }
    return ack + pickRandom(SPOKEN_FLOWS.closing)
  }

  /* ─── Start Voice Interview ───────────────────────────────── */
  const startVoiceInterview = async () => {
    setPhase('voice_room')
    setTranscript('')
    setInterimTranscript('')
    setConvoHistory([])
    setInterviewStage(0)
    setIsThinking(true)

    // Slight delay for setup feel
    await new Promise(r => setTimeout(r, 1000))

    let greeting
    const key = apiKey || GEMINI_API_KEY
    if (key && useAI) {
      greeting = await callGemini('Start the voice interview. Introduce yourself as Priya and ask them to introduce themselves.', [])
    }
    if (!greeting) {
      greeting = pickRandom(SPOKEN_FLOWS.greeting)
    }

    setIsThinking(false)
    setCurrentQuestion(greeting)
    setInterviewStage(1)
    setConvoHistory([{ role: 'interviewer', text: greeting }])

    // Speak the greeting aloud!
    speakText(greeting)
  }

  /* ─── Submit Spoken Answer ────────────────────────────────── */
  const submitVoiceAnswer = async () => {
    stopVoiceListening()
    const fullAnswer = `${transcript} ${interimTranscript}`.trim()
    if (!fullAnswer) {
      alert("Please speak your answer into the microphone first!")
      return
    }

    // Score the spoken answer
    const { score, level } = scoreAnswer(fullAnswer)
    const userItem = { role: 'user', text: fullAnswer, score, level }
    const updatedHistory = [...convoHistory, userItem]
    setConvoHistory(updatedHistory)

    setTranscript('')
    setInterimTranscript('')
    setIsThinking(true)

    const nextStage = interviewStage + 1
    setInterviewStage(nextStage)

    if (nextStage >= 10) {
      // Wrap up
      setIsThinking(false)
      const wrapText = "Thank you so much! That wraps up our voice interview session. You did a wonderful job expressing your thoughts clearly. Let us look at your performance report."
      setCurrentQuestion(wrapText)
      speakText(wrapText)
      setTimeout(() => setPhase('report'), 4500)
      return
    }

    let nextQ
    const key = apiKey || GEMINI_API_KEY
    if (key && useAI) {
      nextQ = await callGemini(fullAnswer, updatedHistory)
    }
    if (!nextQ) {
      nextQ = getFallbackSpokenQuestion(nextStage)
    }

    setIsThinking(false)
    setCurrentQuestion(nextQ)
    setConvoHistory(prev => [...prev, { role: 'interviewer', text: nextQ }])

    // Speak aloud the next question
    speakText(nextQ)
  }

  /* ─── End Interview early ─────────────────────────────────── */
  const endInterview = () => {
    stopSpeaking()
    stopVoiceListening()
    setPhase('report')
  }

  /* ─── Replay current question ─────────────────────────────── */
  const replayQuestion = () => {
    if (currentQuestion) {
      stopVoiceListening()
      speakText(currentQuestion)
    }
  }

  /* ─── Clear transcript to speak again ─────────────────────── */
  const clearAndSpeakAgain = () => {
    setTranscript('')
    setInterimTranscript('')
    startVoiceListening()
  }

  /* ─── Calculate Report Metrics ────────────────────────────── */
  const userAnswers = convoHistory.filter(c => c.role === 'user')
  const avgScore = userAnswers.length
    ? (userAnswers.reduce((sum, a) => sum + (a.score || 0), 0) / userAnswers.length).toFixed(1)
    : 0
  const totalWords = userAnswers.reduce((sum, a) => sum + (a.text?.split(/\s+/).length || 0), 0)
  const avgWords = userAnswers.length ? Math.round(totalWords / userAnswers.length) : 0

  /* ═══════════════════════════════════════════════════════════
     PHASE 1: SETUP (Resume Upload & Voice Readiness)
     ═══════════════════════════════════════════════════════════ */
  if (phase === 'setup') return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">🎙️</div>
        <div>
          <h2 className="section-hero-title">AI Voice Interview Assistant</h2>
          <p className="section-hero-sub">Speak directly with Priya, your AI Placement Interviewer — 100% voice-driven, no typing required!</p>
        </div>
      </div>

      <div className="glass-card voice-setup-card">
        {/* Voice Assistant Persona Banner */}
        <div className="voice-persona-banner">
          <div className="voice-persona-avatar">
            <span className="voice-emoji">👩‍💼</span>
            <div className="voice-pulse-ring"></div>
          </div>
          <div className="voice-persona-details">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h3 className="voice-persona-name">Priya — Spoken AI Interviewer</h3>
              <span className="badge badge-green">🎙️ Voice Assistant</span>
            </div>
            <p className="voice-persona-sub">
              Upload your resume and practice speaking in a real interview. Priya will speak each question out loud,
              listen to your microphone answers, and give human-like follow-up questions tailored to your projects and skills.
            </p>
          </div>
        </div>

        {/* Feature Badges */}
        <div className="voice-features-row">
          <div className="voice-feature-item">
            <span className="voice-feat-icon">🗣️</span>
            <div>
              <strong>Spoken Questions</strong>
              <p>Priya speaks out loud with human-like voice synthesis</p>
            </div>
          </div>
          <div className="voice-feature-item">
            <span className="voice-feat-icon">🎙️</span>
            <div>
              <strong>Voice-Only Answering</strong>
              <p>Zero typing required — speak your answers naturally</p>
            </div>
          </div>
          <div className="voice-feature-item">
            <span className="voice-feat-icon">📄</span>
            <div>
              <strong>Resume Contextual</strong>
              <p>Questions specifically target your skills and projects</p>
            </div>
          </div>
        </div>

        {/* PDF Upload Zone */}
        <div
          className={`mock-upload-zone${resumeFile ? ' uploaded' : ''}${parsing ? ' parsing' : ''}`}
          onClick={() => !parsing && fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); e.stopPropagation() }}
          onDrop={(e) => {
            e.preventDefault(); e.stopPropagation()
            const file = e.dataTransfer.files[0]
            if (file) handleFileChange({ target: { files: [file] } })
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="application/pdf"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />

          {parsing ? (
            <div className="mock-upload-content">
              <div className="mock-upload-spinner"></div>
              <div className="mock-upload-title">Analyzing your resume...</div>
              <div className="mock-upload-sub">Extracting projects, skills, and background for Priya</div>
            </div>
          ) : resumeData ? (
            <div className="mock-upload-content">
              <div className="mock-upload-icon-success">✅</div>
              <div className="mock-upload-title">{resumeFile.name}</div>
              <div className="mock-upload-sub">Resume loaded for voice interview • Click to change</div>
            </div>
          ) : (
            <div className="mock-upload-content">
              <div className="mock-upload-icon">📄</div>
              <div className="mock-upload-title">Upload your Resume PDF to begin</div>
              <div className="mock-upload-sub">PDF format • Max 10MB • Priya will tailor all spoken questions to your resume</div>
            </div>
          )}
        </div>

        {parseError && (
          <div className="alert alert-error" style={{ marginTop: 12 }}>⚠️ {parseError}</div>
        )}

        {/* Resume Preview */}
        {resumeData && (
          <div className="mock-resume-preview">
            <div className="mock-preview-grid">
              <div className="mock-preview-item">
                <span className="mock-preview-count">{resumeData.skills.length}</span>
                <span className="mock-preview-key">Skills Found</span>
              </div>
              <div className="mock-preview-divider"></div>
              <div className="mock-preview-item">
                <span className="mock-preview-count">{resumeData.projects.length}</span>
                <span className="mock-preview-key">Projects Found</span>
              </div>
              <div className="mock-preview-divider"></div>
              <div className="mock-preview-item">
                <span className="mock-preview-count">{resumeData.education.length}</span>
                <span className="mock-preview-key">Education Entries</span>
              </div>
            </div>

            {resumeData.skills.length > 0 && (
              <div className="mock-preview-tags" style={{ marginTop: 10 }}>
                <span className="mock-preview-tag-label">Priya will ask about:</span>
                {resumeData.skills.slice(0, 6).map((s, i) => (
                  <span key={i} className="skill-tag">{s}</span>
                ))}
                {resumeData.projects.slice(0, 2).map((p, i) => (
                  <span key={i} className="badge badge-purple">{p}</span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Browser Voice Check Alert */}
        {!speechSupported && (
          <div className="alert alert-error" style={{ marginTop: 16 }}>
            ⚠️ Your browser does not fully support Speech Recognition. For the optimal voice interview experience, please use <strong>Google Chrome, Microsoft Edge, or Safari</strong>.
          </div>
        )}

        {/* AI Key Settings (Collapsible) */}
        <div className="mock-api-section">
          <button className="mock-api-toggle" onClick={() => setShowApiKeyInput(!showApiKeyInput)}>
            <span>⚙️ AI Intelligence Settings</span>
            <span style={{ transform: showApiKeyInput ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▼</span>
          </button>

          {showApiKeyInput && (
            <div className="mock-api-body">
              <div className="mock-api-info">
                <span>💡 Optional: Add your free Google Gemini API key for dynamic conversational follow-up questions. Otherwise, Priya operates using her offline voice flow engine.</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input
                  className="form-input"
                  type="password"
                  placeholder="Paste Gemini API key..."
                  value={apiKey}
                  onChange={(e) => {
                    setApiKey(e.target.value)
                    localStorage.setItem('gemini_api_key', e.target.value)
                  }}
                  style={{ flex: 1 }}
                />
                {apiKey && <span className="badge badge-green">✓ Saved</span>}
              </div>
            </div>
          )}
        </div>

        {/* Start Button */}
        <button
          className="btn btn-primary voice-start-btn"
          onClick={startVoiceInterview}
          disabled={!resumeData}
          id="start-voice-interview-btn"
        >
          {resumeData ? '🎙️ Enter Voice Interview with Priya' : '📄 Upload Resume to Unlock Voice Interview'}
        </button>
      </div>
    </div>
  )

  /* ═══════════════════════════════════════════════════════════
     PHASE 2: LIVE VOICE INTERVIEW ROOM (NO TYPING — 100% VOICE)
     ═══════════════════════════════════════════════════════════ */
  if (phase === 'voice_room') return (
    <div className="section-wrap voice-room-wrap">
      {/* Top Header Bar */}
      <div className="voice-room-header">
        <div className="voice-header-left">
          <div className={`voice-avatar-pill ${isPriyaSpeaking ? 'speaking' : ''}`}>
            <span>👩‍💼</span>
            <div>
              <div className="voice-avatar-name">Priya</div>
              <div className="voice-avatar-state">
                {isThinking ? '🧠 Thinking...' : isPriyaSpeaking ? '🗣️ Speaking to you...' : isListening ? '👂 Listening to you...' : 'Active Call'}
              </div>
            </div>
          </div>
        </div>

        <div className="voice-header-center">
          <span className="badge badge-purple">Question {Math.min(interviewStage, 10)} of ~10</span>
        </div>

        <div className="voice-header-right">
          <button
            className="btn btn-secondary voice-ctrl-btn"
            onClick={() => setMuted(!muted)}
            title={muted ? 'Unmute Priya' : 'Mute Priya'}
          >
            {muted ? '🔇 Unmute' : '🔊 Sound On'}
          </button>
          <button className="btn btn-danger voice-ctrl-btn" onClick={endInterview}>
            ⏹️ End Interview
          </button>
        </div>
      </div>

      {/* Main Voice Stage */}
      <div className="voice-stage">
        {/* PRIYA'S STAGE (Speaker View) */}
        <div className={`voice-interviewer-card glass-card ${isPriyaSpeaking ? 'active-speaking' : ''}`}>
          <div className="voice-interviewer-center">
            {/* Pulsing Avatar with Waves */}
            <div className="voice-avatar-stage-wrap">
              {isPriyaSpeaking && (
                <>
                  <div className="voice-sound-ripple ripple-1"></div>
                  <div className="voice-sound-ripple ripple-2"></div>
                  <div className="voice-sound-ripple ripple-3"></div>
                </>
              )}
              <div className={`voice-large-avatar ${isPriyaSpeaking ? 'pulsing' : ''}`}>
                👩‍💼
              </div>
            </div>

            {/* Speaking Equalizer */}
            {isPriyaSpeaking && (
              <div className="voice-equalizer">
                <span></span><span></span><span></span><span></span><span></span>
              </div>
            )}

            {/* Spoken Question */}
            <div className="voice-question-box">
              <div className="voice-quote-mark">“</div>
              <p className="voice-question-text">
                {isThinking ? 'Priya is preparing your next question...' : currentQuestion}
              </p>
              <div className="voice-quote-mark end">”</div>
            </div>

            {/* Replay voice button */}
            <button
              className="btn btn-secondary voice-replay-btn"
              onClick={replayQuestion}
              disabled={isPriyaSpeaking || isThinking}
            >
              🔊 Replay Question
            </button>
          </div>
        </div>

        {/* CANDIDATE VOICE HUB (Microphone + Live Speech-to-Text) */}
        <div className="voice-candidate-hub glass-card">
          <div className="voice-candidate-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="voice-mic-indicator-dot" style={{ background: isListening ? '#dc2626' : '#94a3b8' }}></span>
              <strong style={{ fontSize: 14 }}>
                {isListening ? 'Microphone Active — Speak Now!' : 'Your Spoken Response'}
              </strong>
            </div>
            <span className="badge badge-blue">
              {`${transcript} ${interimTranscript}`.trim().split(/\s+/).filter(Boolean).length} spoken words
            </span>
          </div>

          {/* Real-time Spoken Transcript Box */}
          <div className="voice-live-transcript-box">
            {transcript || interimTranscript ? (
              <p className="voice-live-transcript">
                <span>{transcript}</span>
                <span className="voice-interim-text">{interimTranscript}</span>
              </p>
            ) : (
              <p className="voice-live-transcript-empty">
                {isListening
                  ? '🎙️ Listening to you... Speak your answer into your microphone!'
                  : 'Press the microphone button below to start speaking your answer.'}
              </p>
            )}
          </div>

          {/* Voice Action Controls */}
          <div className="voice-controls-panel">
            {/* Big Pulsing Mic Button */}
            <button
              className={`voice-mic-main-btn ${isListening ? 'listening' : ''}`}
              onClick={isListening ? stopVoiceListening : startVoiceListening}
              id="voice-mic-toggle-btn"
              title={isListening ? 'Pause recording' : 'Start speaking'}
            >
              {isListening ? (
                <>
                  <span className="voice-mic-pulse"></span>
                  <span className="voice-mic-icon">⏹️</span>
                </>
              ) : (
                <span className="voice-mic-icon">🎙️</span>
              )}
            </button>

            <div className="voice-mic-status-label">
              {isListening ? (
                <span style={{ color: '#dc2626', fontWeight: 700 }}>Recording your voice... Tap to pause</span>
              ) : (
                <span>Tap microphone to speak</span>
              )}
            </div>

            {/* Response action buttons */}
            <div className="voice-actions-row">
              <button
                className="btn btn-secondary"
                onClick={clearAndSpeakAgain}
                disabled={isThinking}
              >
                🔄 Clear & Redo
              </button>
              <button
                className="btn btn-primary voice-submit-answer-btn"
                onClick={submitVoiceAnswer}
                disabled={(!transcript && !interimTranscript) || isThinking}
                id="submit-voice-answer-btn"
              >
                {isThinking ? '🧠 Thinking...' : '✅ Finished Speaking → Submit Answer'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  /* ═══════════════════════════════════════════════════════════
     PHASE 3: REPORT (Spoken Interview Analysis & Feedback)
     ═══════════════════════════════════════════════════════════ */
  return (
    <div className="section-wrap">
      <div className="section-hero">
        <div className="section-hero-icon">📊</div>
        <div>
          <h2 className="section-hero-title">Voice Interview Performance Report</h2>
          <p className="section-hero-sub">Detailed breakdown of your spoken interview with Priya</p>
        </div>
      </div>

      <div className="mock-report-scores">
        <div className="glass-card mock-report-main-score">
          <div className="mock-score-ring-wrap">
            <svg viewBox="0 0 100 100">
              <defs>
                <linearGradient id="voiceScoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={avgScore >= 7 ? '#16a34a' : avgScore >= 5 ? '#d97706' : '#dc2626'} />
                  <stop offset="100%" stopColor={avgScore >= 7 ? '#22c55e' : avgScore >= 5 ? '#f59e0b' : '#ef4444'} />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e2e8f0" strokeWidth="8" />
              <circle cx="50" cy="50" r="40" fill="none" stroke="url(#voiceScoreGrad)" strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - avgScore / 10)}`}
                transform="rotate(-90 50 50)"
              />
            </svg>
            <div className="mock-score-ring-label">
              <span className="mock-score-ring-num">{avgScore}</span>
              <span className="mock-score-ring-of">/10</span>
            </div>
          </div>
          <div className="mock-score-verdict">
            {avgScore >= 8 ? '🏆 Confident Speaker!' : avgScore >= 6 ? '👍 Clear Communication!' : '📚 Keep Practicing Aloud'}
          </div>
          <div className="mock-score-subtitle">Spoken Fluency & Depth Score</div>
        </div>

        <div className="mock-report-stats-grid">
          <div className="glass-card mock-report-stat">
            <div className="mock-stat-icon">🎙️</div>
            <div className="mock-stat-val">{userAnswers.length}</div>
            <div className="mock-stat-key">Questions Answered</div>
          </div>
          <div className="glass-card mock-report-stat">
            <div className="mock-stat-icon">🗣️</div>
            <div className="mock-stat-val">{avgWords}</div>
            <div className="mock-stat-key">Avg Words Spoken / Answer</div>
          </div>
          <div className="glass-card mock-report-stat">
            <div className="mock-stat-icon">⭐</div>
            <div className="mock-stat-val">{userAnswers.filter(a => a.score >= 8).length}</div>
            <div className="mock-stat-key">High Scoring Answers</div>
          </div>
          <div className="glass-card mock-report-stat">
            <div className="mock-stat-icon">⏱️</div>
            <div className="mock-stat-val">{totalWords}</div>
            <div className="mock-stat-key">Total Spoken Words</div>
          </div>
        </div>
      </div>

      {/* Spoken Conversation Transcript Review */}
      <div className="mock-report-section">
        <h3 className="mock-report-section-title">🎙️ Spoken Interview Transcript</h3>
        <div className="mock-report-convo">
          {convoHistory.map((item, idx) => (
            <div key={idx} className={`mock-report-msg ${item.role === 'interviewer' ? 'mock-report-bot' : 'mock-report-user'}`}>
              <div className="mock-report-msg-header">
                <span className="mock-report-msg-role">
                  {item.role === 'interviewer' ? '👩‍💼 Priya (Spoken)' : '🧑‍💻 You (Voice Answer)'}
                </span>
                {item.role === 'user' && (
                  <span className={`mock-score-pill ${
                    item.score >= 7 ? 'pill-green' : item.score >= 5 ? 'pill-orange' : 'pill-red'
                  }`}>
                    {item.score}/10
                  </span>
                )}
              </div>
              <div className="mock-report-msg-text">{item.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Voice Tips */}
      <div className="glass-card mock-report-tips">
        <h3 className="mock-report-tips-title">💡 Spoken Interview Coaching Tips</h3>
        <div className="mock-tips-list">
          <div className="mock-tip">
            <span className="mock-tip-icon">🎙️</span>
            <span><strong>Pacing & Clarity:</strong> Take a deep breath before speaking. Speak at a steady pace of 130-150 words per minute for optimal clarity during campus drives.</span>
          </div>
          <div className="mock-tip">
            <span className="mock-tip-icon">🎯</span>
            <span><strong>Structure Your Speech:</strong> Use the STAR framework (Situation, Task, Action, Result) so your spoken stories remain focused and impactful.</span>
          </div>
          <div className="mock-tip">
            <span className="mock-tip-icon">🗣️</span>
            <span><strong>Eliminate Filler Words:</strong> When you need a moment to think, pause silently for 1-2 seconds rather than saying "um" or "like". Silence sounds thoughtful and confident.</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mock-report-actions">
        <button className="btn btn-primary" onClick={() => { setPhase('setup'); setResumeData(null); setResumeFile(null); }}>
          📄 New Voice Interview (New Resume)
        </button>
        <button className="btn btn-secondary" onClick={() => setPhase('setup')}>
          🔄 Practice Again (Same Resume)
        </button>
      </div>
    </div>
  )
}
