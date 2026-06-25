import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import CourseCard from './components/CourseCard';
import CourseForm from './components/CourseForm';
import CourseDetails from './pages/CourseDetails';
import LessonPlayer from './pages/LessonPlayer';
import QuizPage from './pages/QuizPage';
import CompletedLesson from './pages/CompletedLesson';
import CompletedLessonsList from './pages/CompletedLessonsList';

const STORAGE_KEY = "LMS_FINAL_2026_V3";

const defaultCourses = [
  { 
    id: 101, title: "React Tutorial", instructor: "React Man", description: "Learn React 19.", 
    lessons: [{ id: "lesson_react_01", title: "Intro to React", videoUrl: "https://www.youtube.com/watch?v=TtPXvEcE11E", content: "React basics.", completed: false, quiz: { question: "React is used for?", options: ["DB", "UI", "OS", "Servers"], correctAnswer: "UI" } }] 
  },
  { 
    id: 102, title: "Git Professional", instructor: "GitHub Man", description: "Master version control.", 
    lessons: [{ id: "lesson_git_01", title: "Git Basics", videoUrl: "https://www.youtube.com/watch?v=hrTQipWp6co", content: "Git commits.", completed: false, quiz: { question: "Save changes command?", options: ["add", "push", "commit", "remote"], correctAnswer: "commit" } }] 
  },
  { 
    id: 103, title: "Video Editing", instructor: "Editing Man", description: "YouTube editing.", 
    lessons: [{ id: "lesson_edit_01", title: "DaVinci Basics", videoUrl: "https://www.youtube.com/watch?v=sNjyOSADDxE", content: "Cutting.", completed: false, quiz: { question: "Primary purpose of a Cut?", options: ["Delete", "Shorten", "Split", "Volume"], correctAnswer: "Split" } }] 
  },
  { 
    id: 104, title: "Trading", instructor: "Alexander Daniel", description: "Profitable trading.", 
    lessons: [{ id: "lesson_trade_01", title: "Fundamentals", videoUrl: "https://www.youtube.com/watch?_YVQN6_nkfs", content: "Risk management.", completed: false, quiz: { question: "Goal of Stop Loss?", options: ["Profit", "Limit Loss", "Buy", "Automate"], correctAnswer: "Limit Loss" } }] 
  }
];

function App() {
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultCourses;
  });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(courses)), [courses]);

  const handleAddCourse = (newCourse) => {
    setCourses([...courses, { ...newCourse, id: Date.now(), lessons: [] }]);
  };

  // --- NEW LESSON FUNCTIONS ---
  const addLesson = (courseId, newLesson) => {
    setCourses(courses.map(c => 
      c.id === parseInt(courseId) 
        ? { ...c, lessons: [...(c.lessons || []), { ...newLesson, id: Date.now().toString(), completed: false }] } 
        : c
    ));
  };

  const deleteLesson = (courseId, lessonId) => {
    setCourses(courses.map(c => 
      c.id === parseInt(courseId) 
        ? { ...c, lessons: c.lessons.filter(l => l.id !== lessonId) } 
        : c
    ));
  };
  // ----------------------------

  const completeLesson = (courseId, lessonId) => {
    setCourses(courses.map(c => c.id === parseInt(courseId) ? {
      ...c, lessons: c.lessons.map(l => l.id === lessonId ? { ...l, completed: true } : l)
    } : c));
  };

  const resetLesson = (courseId, lessonId) => {
    setCourses(courses.map(c => c.id === parseInt(courseId) ? {
      ...c, lessons: c.lessons.map(l => l.id === lessonId ? { ...l, completed: false } : l)
    } : c));
  };

  const filteredCourses = courses.filter((c) => c.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="p-8">
          <Routes>
            <Route path="/" element={
              <>
                <CourseForm onAdd={handleAddCourse} />
                <input type="text" placeholder="Search courses..." className="w-full p-2 border rounded-md my-6" onChange={(e) => setSearchTerm(e.target.value)} />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {filteredCourses.map(c => <div key={c.id}><CourseCard {...c} /><Link to={`/course/${c.id}`} className="text-blue-500 underline mt-2 block">View Details</Link></div>)}
                </div>
              </>
            } />
            {/* Added onAddLesson and onDeleteLesson here */}
            <Route path="/course/:id" element={<CourseDetails courses={courses} onAddLesson={addLesson} onDeleteLesson={deleteLesson} />} />
            <Route path="/lesson/:courseId/:lessonId" element={<LessonPlayer courses={courses} />} />
            <Route path="/quiz/:courseId/:lessonId" element={<QuizPage courses={courses} onComplete={completeLesson} />} />
            <Route path="/completed/:courseId/:lessonId" element={<CompletedLesson courses={courses} onReset={resetLesson} />} />
            <Route path="/completed-lessons" element={<CompletedLessonsList courses={courses} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
export default App;