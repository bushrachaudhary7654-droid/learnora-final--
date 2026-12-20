
import { useState, useEffect } from 'react'
import './App.css'

function QuizSection({ subject, onBack }) {
  const questionSets = {
    Mathematics: [
      {
        question: 'What is 5 + 3?',
        options: ['6', '7', '8', '9'],
        answer: '8'
      },
      {
        question: 'What is 10 × 2?',
        options: ['10', '15', '20', '25'],
        answer: '20'
      },
      {
        question: 'What is 12 ÷ 3?',
        options: ['2', '3', '4', '6'],
        answer: '4'
      }
    ],

    English: [
      {
        question: 'Choose the correct synonym of "Happy".',
        options: ['Sad', 'Joyful', 'Angry', 'Tired'],
        answer: 'Joyful'
      },
      {
        question: 'Which word is a noun?',
        options: ['Beautiful', 'Quickly', 'Teacher', 'Running'],
        answer: 'Teacher'
      },
      {
        question: 'Choose the correct spelling.',
        options: ['Beautifull', 'Beutiful', 'Beautiful', 'Beautifal'],
        answer: 'Beautiful'
      }
    ],

    Physics: [
      {
        question: 'What is the SI unit of force?',
        options: ['Joule', 'Newton', 'Watt', 'Pascal'],
        answer: 'Newton'
      },
      {
        question: 'What is the speed of light approximately?',
        options: ['300,000 km/s', '150,000 km/s', '100 km/s', '500 km/s'],
        answer: '300,000 km/s'
      },
      {
        question: 'Which instrument measures temperature?',
        options: ['Barometer', 'Thermometer', 'Ammeter', 'Voltmeter'],
        answer: 'Thermometer'
      }
    ],

    Biology: [
      {
        question: 'What is the basic unit of life?',
        options: ['Tissue', 'Organ', 'Cell', 'Atom'],
        answer: 'Cell'
      },
      {
        question: 'Which organ pumps blood?',
        options: ['Lungs', 'Heart', 'Brain', 'Kidney'],
        answer: 'Heart'
      },
      {
        question: 'Which part of a plant absorbs water?',
        options: ['Flower', 'Stem', 'Leaves', 'Roots'],
        answer: 'Roots'
      }
    ],

    Chemistry: [
      {
        question: 'What is the chemical symbol for water?',
        options: ['CO2', 'O2', 'H2O', 'NaCl'],
        answer: 'H2O'
      },
      {
        question: 'What is the pH of pure water?',
        options: ['5', '7', '9', '12'],
        answer: '7'
      },
      {
        question: 'Which gas do humans need for respiration?',
        options: ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Hydrogen'],
        answer: 'Oxygen'
      }
    ],

    'Computer Science': [
      {
        question: 'What does CPU stand for?',
        options: [
          'Central Processing Unit',
          'Computer Personal Unit',
          'Central Program Utility',
          'Control Processing User'
        ],
        answer: 'Central Processing Unit'
      },
      {
        question: 'Which language is used to structure web pages?',
        options: ['HTML', 'Python', 'C++', 'Java'],
        answer: 'HTML'
      },
      {
        question: 'What does RAM stand for?',
        options: [
          'Read Access Memory',
          'Random Access Memory',
          'Run All Memory',
          'Rapid Action Machine'
        ],
        answer: 'Random Access Memory'
      }
    ]
  }

  const subjectKey = Object.keys(questionSets).find(
    key => key.toLowerCase() === subject.toLowerCase()
  )

  const questions = questionSets[subjectKey] || [
    {
      question: 'What is the main purpose of studying?',
      options: ['To gain knowledge', 'To waste time', 'To avoid learning', 'None'],
      answer: 'To gain knowledge'
    },
    {
      question: 'Which habit helps students learn better?',
      options: ['Regular practice', 'Ignoring lessons', 'Skipping study', 'None'],
      answer: 'Regular practice'
    },
    {
      question: 'What helps improve understanding?',
      options: ['Revision', 'Guessing', 'Avoiding practice', 'None'],
      answer: 'Revision'
    }
  ]

  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState('')
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const checkAnswer = () => {
    if (!selected) return

    const isCorrect = selected === questions[current].answer
    const newScore = score + (isCorrect ? 1 : 0)

    setScore(newScore)

    if (current === questions.length - 1) {
      setFinished(true)
    } else {
      setCurrent(current + 1)
      setSelected('')
    }
  }

  return (
    <section className="content-section">
      <button onClick={onBack}>←</button>

      <p className="eyebrow">PRACTICE TIME</p>
      <h1>{subject} Quiz 📝</h1>

      {finished ? (
        <div className="saved-card">
          <h2>Quiz Completed! 🎉</h2>
          <h1>{score} / {questions.length}</h1>
          <p>Your final score</p>
          <button className="primary-button" onClick={onBack}>
            Try Another Subject
          </button>
        </div>
      ) : (
        <div className="form-card">
          <p>Question {current + 1} of {questions.length}</p>

          <h2>{questions[current].question}</h2>

          {questions[current].options.map(option => (
            <button
              key={option}
              className="saved-card"
              onClick={() => setSelected(option)}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                border: selected === option
                  ? '2px solid #238b80'
                  : '1px solid #ddd',
                background: selected === option ? '#e8f5f1' : '#fffdf9',
                cursor: 'pointer',
                marginBottom: '10px'
              }}
            >
              {option}
            </button>
          ))}

          <button
            className="primary-button"
            onClick={checkAnswer}
            disabled={!selected}
          >
            {current === questions.length - 1
              ? 'Finish Quiz'
              : 'Next Question'}
          </button>
        </div>
      )}
    </section>
  )
}

 
function FlashcardSection() {
  const cards = [
    {
      question: 'What is learning?',
      answer: 'Learning is acquiring knowledge through study and experience.'
    },
    {
      question: 'What is a variable?',
      answer: 'A variable stores a value in a program.'
    },
    {
      question: 'What is photosynthesis?',
      answer: 'Plants make food using sunlight, water and carbon dioxide.'
    },
    {
      question: 'What is the function of the CPU?',
      answer: 'The CPU processes instructions and performs calculations.'
    },
    {
      question: 'What is communication?',
      answer: 'Communication is the exchange of information and ideas.'
    }
  ]

  const [current, setCurrent] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)

  const nextCard = () => {
    setCurrent((current + 1) % cards.length)
    setShowAnswer(false)
  }

  const previousCard = () => {
    setCurrent((current - 1 + cards.length) % cards.length)
    setShowAnswer(false)
  }

  return (
    <section className="content-section">
      <p className="eyebrow">QUICK REVISION</p>
      <h1>Flashcards 🎴</h1>
      <p>Test your memory and revise important concepts.</p>

      <div className="form-card flashcard-box">
        <p>Card {current + 1} of {cards.length}</p>

        <div className="flashcard-progress">
          <div style={{
            width: `${((current + 1) / cards.length) * 100}%`
          }} />
        </div>

        <div className="flashcard-content">
          <span>{showAnswer ? '💡 ANSWER' : '❓ QUESTION'}</span>
          <h2>
            {showAnswer
              ? cards[current].answer
              : cards[current].question}
          </h2>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowAnswer(!showAnswer)}
        >
          {showAnswer ? 'Show Question' : 'Reveal Answer'}
        </button>

        <div className="flashcard-navigation">
          <button onClick={previousCard}>← Previous</button>
          <button onClick={nextCard}>Next →</button>
        </div>
      </div>
    </section>
  )
}


function VoiceNotesSection() {
  const [text, setText] = useState(() => {
  return localStorage.getItem('learnoraVoiceNote') || ''
})
useEffect(() => {
  localStorage.setItem('learnoraVoiceNote', text)
}, [text])
  const [recording, setRecording] = useState(false)
  const [message, setMessage] = useState('')
 const [savedNotes, setSavedNotes] = useState(() => {
  return JSON.parse(localStorage.getItem('learnoraSavedVoiceNotes') || '[]')
})
useEffect(() => {
  localStorage.setItem('learnoraSavedVoiceNotes', JSON.stringify(savedNotes))
}, [savedNotes])

  const startRecording = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setMessage('Voice recognition is not supported. Please use Chrome.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.continuous = true
    recognition.interimResults = true

    recognition.onstart = () => {
      setRecording(true)
      setMessage('Listening... Speak now.')
    }

    recognition.onresult = (event) => {
      let transcript = ''

      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript + ' '
        }
      }

      if (transcript) {
        setText(previous => previous + transcript)
      }
    }

    recognition.onerror = () => {
      setRecording(false)
      setMessage('Recording error. Please try again.')
    }

    recognition.onend = () => {
      setRecording(false)
    }

    try {
      recognition.start()
      window.voiceRecognition = recognition
    } catch {
      setMessage('Unable to start recording. Please try again.')
    }
  }

  const stopRecording = () => {
    window.voiceRecognition?.stop()
    setRecording(false)
    setMessage('Recording stopped.')
  }

  const saveNote = () => {
    if (!text.trim()) {
      setMessage('Please record or write something first.')
      return
    }

    const newNote = {
      id: Date.now(),
      content: text.trim(),
      date: new Date().toLocaleString()
    }

    setSavedNotes(previous => [newNote, ...previous])
    setText('')
    setMessage('Voice note saved successfully!')
  }

  const deleteNote = (id) => {
    setSavedNotes(previous => previous.filter(note => note.id !== id))
    setMessage('Voice note deleted.')
  }

  const copyNotes = async () => {
    if (!text.trim()) {
      setMessage('There are no notes to copy.')
      return
    }

    try {
      await navigator.clipboard.writeText(text)
      setMessage('Notes copied successfully!')
    } catch {
      setMessage('Unable to copy notes. Please try again.')
    }
  }

  return (
    <section className="content-section">
      <p className="eyebrow">LISTEN AND LEARN</p>
      <h1>Voice Notes 🎙️</h1>
      <p>Convert your lectures into text notes.</p>

      <div className="form-card">
        <h3>Lecture Recording</h3>

        <button
          className="primary-button"
          onClick={recording ? stopRecording : startRecording}
        >
          {recording ? '⏹ Stop Recording' : '🎙️ Start Recording'}
        </button>

        <p>{message}</p>

        <textarea
          rows="7"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Your voice notes will appear here..."
        />

        <button className="primary-button" onClick={saveNote}>
          💾 Save Voice Note
        </button>

        <button className="primary-button" onClick={copyNotes}>
          📋 Copy Notes
        </button>
      </div>

      <div className="form-card">
        <h3>My Saved Voice Notes 🎧</h3>

        {savedNotes.length === 0 ? (
          <p>No saved voice notes yet.</p>
        ) : (
          savedNotes.map((item, index) => (
            <div className="saved-voice-note" key={item.id}>
              <p><strong>Voice Note {savedNotes.length - index}</strong></p>
              <small>{item.date}</small>
              <p>{item.content}</p>

              <button
                className="delete-note-button"
                onClick={() => deleteNote(item.id)}
              >
                🗑 Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  )
}


function AssignmentSection() {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [instructions, setInstructions] = useState('')
  const [deadline, setDeadline] = useState('')
  const [saved, setSaved] = useState(() => {
  return JSON.parse(localStorage.getItem('learnoraAssignments')) || []
})
useEffect(() => {
  localStorage.setItem('learnoraAssignments', JSON.stringify(saved))
}, [saved])
  const [filter, setFilter] = useState('All')

  const saveAssignment = () => {
    if (!title.trim() || !subject.trim()) {
      alert('Please enter title and subject.')
      return
    }

    setSaved(previous => [
      ...previous,
      {
        id: Date.now(),
        title,
        subject,
        instructions,
        deadline,
        completed: false
      }
    ])

    setTitle('')
    setSubject('')
    setInstructions('')
    setDeadline('')
  }

  const toggleComplete = (id) => {
    setSaved(previous =>
      previous.map(item =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  const deleteAssignment = (id) => {
    setSaved(previous => previous.filter(item => item.id !== id))
  }

  const filtered = saved.filter(item =>
    filter === 'All' ? true :
    filter === 'Completed' ? item.completed : !item.completed
  )

  return (
    <section className="content-section">
      <p className="eyebrow">ACADEMIC SUPPORT</p>
      <h1>Assignment Assistance 📝</h1>
      <p>Organise your academic tasks and keep track of deadlines.</p>

      <div className="form-card">
        <h3>✨ Create Assignment</h3>

        <input
          placeholder="Assignment title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          placeholder="Subject name"
          value={subject}
          onChange={e => setSubject(e.target.value)}
        />

        <textarea
          rows="4"
          placeholder="Assignment instructions..."
          value={instructions}
          onChange={e => setInstructions(e.target.value)}
        />

        <label>Deadline</label>
        <input
          type="date"
          value={deadline}
          onChange={e => setDeadline(e.target.value)}
        />

        <button className="primary-button" onClick={saveAssignment}>
          + Save Assignment
        </button>
      </div>

      <h2>My Assignments ({saved.length})</h2>

      <div className="assignment-filters">
        {['All', 'Pending', 'Completed'].map(item => (
          <button
            key={item}
            className={filter === item ? 'active-filter' : ''}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="empty-message">No assignments here yet.</p>
      ) : (
        filtered.map(item => (
          <div className="saved-card" key={item.id}>
            <h3>{item.title}</h3>
            <p><strong>Subject:</strong> {item.subject}</p>
            <p>{item.instructions}</p>
            <p>📅 Deadline: {item.deadline || 'Not set'}</p>
            <p>Status: {item.completed ? 'Completed ✓' : 'Pending'}</p>

            <button
              className="primary-button"
              onClick={() => toggleComplete(item.id)}
            >
              {item.completed ? 'Mark Pending' : 'Mark Completed'}
            </button>

            <button
              className="delete-note-button"
              onClick={() => deleteAssignment(item.id)}
            >
              🗑 Delete
            </button>
          </div>
        ))
      )}
    </section>
  )
}

function ProjectSection() {
  const [title, setTitle] = useState('')
  const [subject, setSubject] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('Not Started')
  const [projects, setProjects] = useState(() => {
  return JSON.parse(localStorage.getItem('learnoraProjects')) || []
})
useEffect(() => {
  localStorage.setItem('learnoraProjects', JSON.stringify(projects))
}, [projects])
  const saveProject = () => {
    if (!title.trim() || !subject.trim()) {
      alert('Please enter project title and subject.')
      return
    }

    setProjects(previous => [
      ...previous,
      { id: Date.now(), title, subject, description, status }
    ])

    setTitle('')
    setSubject('')
    setDescription('')
    setStatus('Not Started')
  }

  const updateStatus = (id, newStatus) => {
    setProjects(previous =>
      previous.map(item =>
        item.id === id ? { ...item, status: newStatus } : item
      )
    )
  }

  const deleteProject = (id) => {
    setProjects(previous => previous.filter(item => item.id !== id))
  }

  return (
    <section className="content-section">
      <p className="eyebrow">PROJECT SUPPORT</p>
      <h1>Project Guidance 📊</h1>
      <p>Plan your projects and monitor your progress.</p>

      <div className="form-card">
        <h3>✨ Create Your Project</h3>

        <input
          placeholder="Project title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          placeholder="Subject name"
          value={subject}
          onChange={e => setSubject(e.target.value)}
        />

        <textarea
          rows="5"
          placeholder="Describe your project..."
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <label>Project Status</label>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option>Not Started</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button className="primary-button" onClick={saveProject}>
          + Save Project
        </button>
      </div>

      <h2>My Projects ({projects.length})</h2>

      {projects.length === 0 ? (
        <p className="empty-message">No projects added yet.</p>
      ) : (
        projects.map(item => (
          <div className="saved-card" key={item.id}>
            <h3>{item.title}</h3>
            <p><strong>Subject:</strong> {item.subject}</p>
            <p>{item.description}</p>

            <label>Update Status</label>
            <select
              value={item.status}
              onChange={e => updateStatus(item.id, e.target.value)}
            >
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <button
              className="delete-note-button"
              onClick={() => deleteProject(item.id)}
            >
              🗑 Delete Project
            </button>
          </div>
        ))
      )}
    </section>
  )
}

 function App(){
  const [activeTab, setActiveTab] = useState('Home')
  const [notes, setNotes] = useState(() => {
  return JSON.parse(localStorage.getItem('learnoraNotes')) || []
})
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [searchNote, setSearchNote] = useState('')
 const [tasks, setTasks] = useState(() => {
  return JSON.parse(localStorage.getItem('learnoraTasks')) || []
})
  const [task, setTask] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem('learnoraLoggedIn') === 'true'
)
  const [showWelcome, setShowWelcome] = useState(true)
  const [authMode, setAuthMode] = useState('login')
const [noteFilter, setNoteFilter] = useState('All Notes')
const [plannerSearch, setPlannerSearch] = useState('')
const [plannerFilter, setPlannerFilter] = useState('All')
useEffect(() => {
  localStorage.setItem('learnoraNotes', JSON.stringify(notes))
}, [notes])

useEffect(() => {
  localStorage.setItem('learnoraTasks', JSON.stringify(tasks))
}, [tasks])
  const features = [
    
 
    ['📚', 'Easy Notes', 'Create study notes', 'mint'],
    ['📝', 'Practice Quiz', 'Test your knowledge', 'pink'],
    ['🎴', 'Flashcards', 'Revise smarter', 'mint'],
    ['🎙️', 'Voice Notes', 'Organise lecture notes', 'pink'],
    ['📅', 'Study Planner', 'Plan your study time', 'mint'],
    ['📂', 'Assignments', 'Manage your work', 'pink']
  ]

  const subjects = [
    ['∑', 'Mathematics'],
    ['📈', 'Calculus'],
    ['⚛️', 'Physics'],
    ['🧪', 'Chemistry'],
    ['💻', 'Computer Science'],
    ['📖', 'English']
  ]

  const addNote = () => {
    if (!title.trim() || !note.trim()) return
    setNotes([...notes, { title, note }])
    setTitle('')
    setNote('')
  }

  const addTask = () => {
    if (!task.trim()) return
    setTasks([...tasks, { text: task, done: false }])
    setTask('')
  }

  const toggleTask = (index) => {
    setTasks(tasks.map((item, i) =>
      i === index ? { ...item, done: !item.done } : item
    ))
  }

{authMode === 'login' && (
  <div style={{
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '12px 0'
  }}>
 
    <label style={{ display: 'flex', alignItems: 'center', gap: '5px', whiteSpace: 'nowrap' }}>
      <input type="checkbox" />
      Remember Me
    </label>

    <span style={{ color: '#238b80', whiteSpace: 'nowrap' }}>
      Forgot Password?
    </span>
  </div>
)}
 
if (showWelcome) {
  return (
    <div className="app">
      <section
        className="content-section welcome-screen"
         style={{
         height: '460px',
         minHeight: '460px',
         width: '100%',
         maxWidth: '800px',
         margin: '30px auto',
         display: 'flex',
         alignItems: 'center',
         justifyContent: 'center',
         padding: '20px',
         boxSizing: 'border-box',
         background: 'transparent',
         boxShadow: 'none',
         border: 'none',
           }}
      >
        <div style={{
          textAlign: 'center',
          width: '100%',
          maxWidth: '350px'
        }}>
          
<div style={{
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: '15px',
  background: 'transparent'
}}>
  <svg width="230" height="90" viewBox="0 0 230 90">
    <g fill="none" stroke="#238b80" strokeWidth="2.5"
       strokeLinejoin="round" strokeLinecap="round">
      <path d="M15 34 L48 20 L81 34 L48 48 Z" />
      <path d="M24 39 V55 Q48 68 72 55 V39" />
      <path d="M81 34 V53" />

      <path d="M79 36 L115 18 L151 36 L115 54 Z" />
      <path d="M89 42 V62 Q115 79 141 62 V42" />
      <path d="M151 36 V56" />

      <path d="M149 34 L182 20 L215 34 L182 48 Z" />
      <path d="M158 39 V55 Q182 68 206 55 V39" />
      <path d="M215 34 V53" />
    </g>
  </svg>
</div>


          <h1 style={{
            fontSize: '38px',
            color: '#238b80',
            fontFamily: 'Playfair Display',
            margin: '10px 0'
          }}>
            Learnora
          </h1>

          <p>Your Personal Study Assistant</p>

          <button
            className="primary-button"
            style={{
              width: '100%',
              marginTop: '35px'
            }}
            onClick={() => setShowWelcome(false)}
          >
            Get Started →
          </button>
        </div>
      </section>
    </div>
  )
}

if (!isLoggedIn) {
  return (
    <div className="app">
      <section className="content-section">
        <div style={{ textAlign: 'center', marginBottom: '25px' }}>
          <div style={{ fontSize: '55px' }}>🎓</div>
          <h1>Welcome Back!</h1>
          <p>Sign in to continue</p>
        </div>

        {authMode === 'signup' && (
          <input
            type="text"
            placeholder="Full Name"
            style={{ width: '100%', marginBottom: '12px' }}
          />
        )}

        <input
  type="email"
  defaultValue={localStorage.getItem('learnoraEmail') || ''}
  placeholder="Email Address"
  style={{ width: '100%', marginBottom: '12px' }}
/>

        <input
          type="password"
          placeholder="Password"
          style={{ width: '100%', marginBottom: '12px' }}
        />

        {authMode === 'login' && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            margin: '12px 0',
            fontSize: '13px'
          }}>
            <label>
              <input type="checkbox" /> Remember Me
            </label>
            <span style={{ color: '#238b80' }}>Forgot Password?</span>
          </div>
        )}

        <button
          className="primary-button"
          style={{ width: '100%' }}
          onClick={() => {
  const email = document.querySelector('input[type="email"]').value
  const password = document.querySelector('input[type="password"]').value

  if (!email || !password) {
    alert('Please enter your email and password.')
    return
  }
localStorage.setItem('learnoraEmail', email)
localStorage.setItem('learnoraLoggedIn', 'true')
  setIsLoggedIn(true)
}}
        >
          {authMode === 'login' ? 'Login' : 'Sign Up'}
        </button>

        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          {authMode === 'login'
            ? "Don't have an account?"
            : 'Already have an account?'}
        </p>

        <button
          className="primary-button"
          style={{
            width: '100%',
            background: '#e5f3ed',
            color: '#238b80'
          }}
          onClick={() =>
            setAuthMode(authMode === 'login' ? 'signup' : 'login')
          }
        >
          {authMode === 'login' ? 'Create Account' : 'Login'}
        </button>
      </section>
    </div>
  )
}         
  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setActiveTab('Home')}>
          <span className="brand-icon">🎓</span>
          Learnora
        </button>
        <button className="profile-button" onClick={() => setActiveTab('Profile')}>
          👤
        </button>
      </header>

      <main className="main-content">
        {activeTab !== 'Home' && !activeTab.startsWith('Quiz:') && (
  <button
   onClick={() => setActiveTab(
  activeTab === 'Assignment Assistance' ||
  activeTab === 'Project Guidance'
    ? 'Assignments'
    : 'Home'
)}
    style={{
      marginBottom: '20px',
      padding: '10px 18px',
      borderRadius: '12px',
      border: '1px solid #238b80',
      background: '#e5f3ed',
      color: '#238b80',
      fontWeight: '600',
      cursor: 'pointer'
    }}
  >
    ← 
  </button>
)}
        {activeTab === 'Home' && (
          <>
            <section className="welcome">
              <p className="eyebrow">YOUR PERSONAL STUDY ASSISTANT</p>
              <h1>Hello, Student! 👋</h1>
              <p>Ready to make today a productive learning day?</p>
            </section>

            <section className="quote-card">
              <div>
                <span className="quote-label">A LITTLE MOTIVATION</span>
                <h2>Study smarter.<br />Achieve more.</h2>
                <p>Your journey to success starts here.</p>
              </div>
              <span className="quote-icon">✨</span>
            </section>

            <div className="section-heading">
              <h2>Your Study Tools</h2>
              <p>Everything you need in one place.</p>
            </div>

            <section className="feature-grid">
              {features.map(([icon, name, desc, color]) => (
                <button
                  className={`feature-card ${color}`}
                  key={name}
                  onClick={() => setActiveTab(name)}
                >
                  <span className="feature-icon">{icon}</span>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <span className="card-arrow">→</span>
                </button>
              ))}
            </section>

            <section className="today-card">
              <div>
                <span className="quote-label">YOUR DAILY GOAL</span>
                <h2>Keep learning!</h2>
                <p>Small steps lead to big achievements.</p>
              </div>
              <span className="goal-icon">🌱</span>
            </section>

            <div className="section-heading">
              <h2>Explore Subjects</h2>
              <p>Choose a subject to get started.</p>
            </div>

            <section className="feature-grid">
              {subjects.map(([icon, name]) => (
                <button className="feature-card mint" key={name}
                  onClick={() => setActiveTab('Easy Notes')}>
                  <span className="feature-icon">{icon}</span>
                  <h3>{name}</h3>
                  <p>Explore study material</p>
                </button>
              ))}
            </section>
          </>
        )}

        {(activeTab === 'Notes' || activeTab === 'Easy Notes') && (
          <section className="content-section">
            <p className="eyebrow">LEARN AND ORGANISE</p>
            <h1>Easy Notes 📚</h1>
            <p>Create and save your study notes.</p>
           <input
  type="text"
  value={searchNote}
  onChange={e => setSearchNote(e.target.value)}
  placeholder="🔍 Search your notes..."
  className="notes-search"
/>

<div className="notes-filters">
  {['All Notes', 'My Notes', 'Shared'].map(filter => (
    <button
      key={filter}
      className={noteFilter === filter ? 'active' : ''}
      onClick={() => setNoteFilter(filter)}
    >
      {filter}
    </button>
  ))}
</div>
            <div className="form-card">
              <h3>Create a New Note</h3>
              <input value={title} onChange={e => setTitle(e.target.value)}
                placeholder="Enter note title" />
              <textarea rows="5" value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Write your notes here..." />
              <button className="primary-button" onClick={addNote}>+ Save Note</button>
            </div>
            <h2>My Saved Notes ({notes.length})</h2>
           {notes.filter(item =>
  noteFilter !== 'Shared' &&
  (
    item.title.toLowerCase().includes(searchNote.toLowerCase()) ||
    item.note.toLowerCase().includes(searchNote.toLowerCase())
  )
).map((item, i) => (
              <div className="saved-card" key={i}>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </div>
            ))}

            </section>
        )}

       
{activeTab === 'Study Planner' || activeTab === 'Planner' ? (
  <section className="content-section">
    <p className="eyebrow">PLAN YOUR SUCCESS</p>
    <h1>Study Planner 📅</h1>
    <p>Organise your study routine and track your progress.</p>

    <div className="form-card">
      <h3>➕ Add a Study Task</h3>
      <input
        value={task}
        onChange={e => setTask(e.target.value)}
        placeholder="Enter your study task..."
      />
      <button className="primary-button" onClick={addTask}>
        + Add Task
      </button>
    </div>

    <h2>My Tasks ({tasks.length})</h2>

    <input
      className="notes-search"
      placeholder="🔍 Search your tasks..."
      value={plannerSearch}
      onChange={e => setPlannerSearch(e.target.value)}
    />

    <div className="notes-filters">
      {['All', 'Pending', 'Completed'].map(filter => (
        <button
          key={filter}
          className={plannerFilter === filter ? 'active' : ''}
          onClick={() => setPlannerFilter(filter)}
        >
          {filter}
        </button>
      ))}
    </div>

    {tasks
      .map((item, i) => ({ item, index: i }))
      .filter(({ item }) => {
        const matchesSearch = item.text.toLowerCase().includes(
          plannerSearch.toLowerCase()
        )
        const matchesFilter =
          plannerFilter === 'All' ||
          (plannerFilter === 'Completed' && item.done) ||
          (plannerFilter === 'Pending' && !item.done)

        return matchesSearch && matchesFilter
      })
      .map(({ item, index }) => (
        <div className="saved-card" key={index}>
          <label>
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => toggleTask(index)}
            />
            <span style={{
              textDecoration: item.done ? 'line-through' : 'none',
              opacity: item.done ? 0.6 : 1
            }}>
              {item.text}
            </span>
          </label>
        </div>
      ))}

    {tasks.length === 0 && (
      <p>Your study tasks will appear here. 🌱</p>
    )}
  </section>
) : null}


       {activeTab === 'Practice Quiz' && (
  <section className="content-section">
    <p className="eyebrow">TEST YOUR KNOWLEDGE</p>
    <h1>Practice Quiz 📝</h1>
    <p>Choose a subject and start practising.</p>

    <div className="feature-grid">
      {subjects.map(([icon, name]) => (
        <button
          className="feature-card mint"
          key={name}
          onClick={() => setActiveTab('Quiz: ' + name)}
        >
          <span className="feature-icon">{icon}</span>
          <h3>{name}</h3>
          <p>Start Practice →</p>
        </button>
      ))}
    </div>
  </section>
)}
{activeTab.startsWith('Quiz:') && (
  <QuizSection
    subject={activeTab.replace('Quiz: ', '')}
    onBack={() => setActiveTab('Practice Quiz')}
  />
)}
      {activeTab === 'Flashcards' && (
  <FlashcardSection />
)}

       {activeTab === 'Voice Notes' && (
  <VoiceNotesSection />
)}

       {activeTab === 'Assignments' && (
  <section className="content-section">
    <p className="eyebrow">ACADEMIC SUPPORT</p>
    <h1>Assignments & Projects 📂</h1>
    <p>Choose what you want help with.</p>

    <button
      className="feature-card mint"
      onClick={() => setActiveTab('Assignment Assistance')}
    >
      <span className="feature-icon">📝</span>
      <h3>Assignment Assistance</h3>
      <p>Organise and manage your assignments.</p>
      <span>Explore →</span>
    </button>

    <button
      className="feature-card pink"
      onClick={() => setActiveTab('Project Guidance')}
    >
      <span className="feature-icon">📊</span>
      <h3>Project Guidance</h3>
      <p>Plan and manage your academic projects.</p>
      <span>Explore →</span>
    </button>
  </section>
)}
{activeTab === 'Assignment Assistance' && (
  <AssignmentSection />
)}{activeTab === 'Project Guidance' && (
  <ProjectSection />
)}
{activeTab === 'Profile' && (
  <section className="content-section">
    <p className="eyebrow">YOUR LEARNING SPACE</p>
    <h1>My Profile 👤</h1>

    <div className="form-card">
      <div className="feature-icon">🎓</div>
      <h2>Welcome to Learnora!</h2>
      <p>Your personal student dashboard.</p>

      <input
        type="text"
        placeholder="Enter your full name"
        defaultValue={localStorage.getItem('learnoraName') || ''}
        onChange={e =>
          localStorage.setItem('learnoraName', e.target.value)
        }
      />

      <input
        type="email"
        placeholder="Enter your email"
        defaultValue={localStorage.getItem('learnoraEmail') || ''}
        onChange={e =>
          localStorage.setItem('learnoraEmail', e.target.value)
        }
      />

      <button
        className="primary-button"
        onClick={() => alert('Profile updated successfully!')}
      >
        Update Profile
      </button>

      <button
        className="primary-button"
        onClick={() => {
          localStorage.removeItem('learnoraLoggedIn')
          setIsLoggedIn(false)
          setShowWelcome(true)
          setActiveTab('Home')
        }}
      >
        🚪 Logout
      </button>
    </div>

    <h2>My Learning Activity</h2>

    <div className="feature-grid">
      <div className="feature-card mint" onClick={() => setActiveTab('Notes')} style={{ cursor: 'pointer' }}>
        <h2>📚</h2>
        <h3>Saved Notes</h3>
        <p>Keep your study notes organised.</p>
      </div>

      <div className="feature-card pink" onClick={() => setActiveTab('Assignments')} style={{ cursor: 'pointer' }}>
        <h2>📝</h2>
        <h3>Assignments</h3>
        <p>Track your academic work.</p>
      </div>

      <div className="feature-card mint" onClick={() => setActiveTab('Project Guidance')} style={{ cursor: 'pointer' }}>
        <h2>📊</h2>
        <h3>Projects</h3>
        <p>Manage your project progress.</p>
      </div>

      <div className="feature-card pink" onClick={() => setActiveTab('Planner')} style={{ cursor: 'pointer' }}>
        <h2>🎯</h2>
        <h3>Study Goals</h3>
        <p>Keep moving towards success.</p>
      </div>
    </div>
  </section>
  )}
        </main>
        <nav className="bottom-nav">
  {[
    ['⌂', 'Home'],
    ['▤', 'Notes'],
    ['▦', 'Planner'],
    ['♙', 'Profile']
  ].map(([icon, label]) => (
    <button
      key={label}
      className={activeTab === label ? 'nav-item active' : 'nav-item'}
      onClick={() => setActiveTab(label)}
    >
      <span>{icon}</span>
      {label}
    </button>
  ))}
</nav>
</div>
)
}

export default App