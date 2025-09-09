import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Floating element component for the background stream
const FloatingElement = ({ symbol, delay, duration, size, startX }) => {
  return (
    <div 
      className={`absolute opacity-20 font-bold`}
      style={{
        left: `${startX}%`,
        fontSize: size === 'sm' ? '1rem' : size === 'base' ? '1.5rem' : size === 'lg' ? '2rem' : '2.5rem',
        animation: `float ${duration}s linear ${delay}s infinite`,
        color: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444', '#ec4899', '#06b6d4'][Math.floor(Math.random() * 7)]
      }}
    >
      {symbol}
    </div>
  );
};

function App() {
  const [profile, setProfile] = useState('');
  const [skills, setSkills] = useState('');
  const [projects, setProjects] = useState('');
  const [transcript, setTranscript] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [floatingElements, setFloatingElements] = useState([]);

  // Initialize floating elements for background stream
  useEffect(() => {
    const elements = [];
    const symbols = ['🎓', '📚', '💻', '🎯', '🚀', '💡', '🔍', '📊', '📈', '🧠', '🔧', '🎨', '📝', '🔬', '🌍', '⭐'];
    
    for (let i = 0; i < 40; i++) {
      elements.push({
        id: i,
        symbol: symbols[Math.floor(Math.random() * symbols.length)],
        delay: Math.random() * 10,
        duration: 20 + Math.random() * 20,
        size: ['sm', 'base', 'lg', 'xl'][Math.floor(Math.random() * 4)],
        startX: Math.random() * 100
      });
    }
    
    setFloatingElements(elements);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post('http://localhost:8000/analyze', {
        skills: skills.split(',').map(skill => skill.trim()).filter(skill => skill),
        job_description: jobDescription,
        projects: projects,
        transcript: transcript
      });
      
      setResults(response.data);
    } catch (error) {
      console.error('Error analyzing skills:', error);
      setResults({
        skill_gaps: ['Error connecting to server. Please make sure the backend is running.'],
        micro_projects: [],
        resume_bullets: []
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background stream elements */}
      <div className="fixed inset-0 z-0">
        {floatingElements.map(element => (
          <FloatingElement 
            key={element.id}
            symbol={element.symbol}
            delay={element.delay}
            duration={element.duration}
            size={element.size}
            startX={element.startX}
          />
        ))}
      </div>
      
      {/* Content container */}
      <div className="relative z-10 min-h-screen bg-gradient-to-br from-blue-50/80 to-indigo-50/80 py-8 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Skills-to-Job Pathfinder Agent</h1>
            <p className="text-gray-600 text-lg">Analyze your skills against job requirements and get personalized recommendations</p>
          </header>

          <main>
            <form onSubmit={handleSubmit} className="bg-white/80 rounded-xl shadow-xl p-6 mb-8 backdrop-blur-sm border border-white/50">
              <div className="space-y-8">
                {/* Your Profile Section */}
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Profile</h2>
                  <div>
                    <label htmlFor="profile" className="block text-sm font-medium text-gray-700 mb-1">
                      Personal Information
                    </label>
                    <textarea
                      id="profile"
                      value={profile}
                      onChange={(e) => setProfile(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                      rows="3"
                      placeholder="Tell us about yourself, your background, and career goals..."
                    ></textarea>
                  </div>
                </div>

                {/* Current Skills Section */}
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Current Skills</h2>
                  <div>
                    <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">
                      Your Skills (comma separated)
                    </label>
                    <textarea
                      id="skills"
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
                      rows="3"
                      placeholder="e.g., Python, JavaScript, SQL, Project Management"
                    ></textarea>
                  </div>
                </div>

                {/* Current Projects & Experience Section */}
                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Current Projects & Experience</h2>
                  <div>
                    <label htmlFor="projects" className="block text-sm font-medium text-gray-700 mb-1">
                      Projects and Work Experience
                    </label>
                    <textarea
                      id="projects"
                      value={projects}
                      onChange={(e) => setProjects(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
                      rows="3"
                      placeholder="Describe your current projects and relevant work experience..."
                    ></textarea>
                  </div>
                </div>

                {/* Education & Transcript Section */}
                <div className="border-l-4 border-yellow-500 pl-4 py-2">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Education & Transcript (Optional)</h2>
                  <div>
                    <label htmlFor="transcript" className="block text-sm font-medium text-gray-700 mb-1">
                      Academic Background and Transcript
                    </label>
                    <textarea
                      id="transcript"
                      value={transcript}
                      onChange={(e) => setTranscript(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 shadow-sm"
                      rows="3"
                      placeholder="Paste your transcript or describe your educational background..."
                    ></textarea>
                  </div>
                </div>

                {/* Target Job Section */}
                <div className="border-l-4 border-red-500 pl-4 py-2">
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Target Job</h2>
                  <div>
                    <label htmlFor="jobDescription" className="block text-sm font-medium text-gray-700 mb-1">
                      Job Description
                    </label>
                    <textarea
                      id="jobDescription"
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 shadow-sm"
                      rows="3"
                      placeholder="Paste the job description you're interested in..."
                    ></textarea>
                  </div>
                </div>

                {/* Analyze Button */}
                <div className="text-center pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-8 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Analyzing...
                      </span>
                    ) : 'Analyze My Skills'}
                  </button>
                </div>
              </div>
            </form>

            {results && (
              <div className="bg-white/80 rounded-xl shadow-xl p-6 backdrop-blur-sm border border-white/50">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Analysis Results</h2>
                
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-700 mb-3 flex items-center">
                    <span className="mr-2">Skill Gaps</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </h3>
                  <ul className="list-disc pl-5 space-y-2">
                    {results.skill_gaps.map((gap, index) => (
                      <li key={index} className="text-gray-600">{gap}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-700 mb-3 flex items-center">
                    <span className="mr-2">Suggested Micro-Projects</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </h3>
                  <ol className="list-decimal pl-5 space-y-2">
                    {results.micro_projects.map((project, index) => (
                      <li key={index} className="text-gray-600">{project}</li>
                    ))}
                  </ol>
                </div>
                
                <div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-3 flex items-center">
                    <span className="mr-2">Resume Bullet Points</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                    </svg>
                  </h3>
                  <ul className="list-disc pl-5 space-y-2">
                    {results.resume_bullets.map((bullet, index) => (
                      <li key={index} className="text-gray-600">{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </main>

          <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>Skills-to-Job Pathfinder Agent © 2025</p>
          </footer>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.2;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default App;