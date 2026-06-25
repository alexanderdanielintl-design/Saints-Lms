import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function QuizPage({ courses, onComplete }) {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(30);
  const [wrongAttempts, setWrongAttempts] = useState(0);

  const course = courses.find(c => c.id === parseInt(courseId));
  const lesson = course?.lessons.find(l => l.id === lessonId);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      alert("Time's up!");
      navigate(`/course/${courseId}`);
    }
  }, [timeLeft, navigate, courseId]);

  const handleAnswer = (selected) => {
    if (selected === lesson.quiz.correctAnswer) {
      alert("Correct! Well done.");
      onComplete(courseId, lessonId);
      navigate(`/course/${courseId}`);
    } else {
      const newAttempts = wrongAttempts + 1;
      setWrongAttempts(newAttempts);
      if (newAttempts >= 3) {
        alert("3 incorrect attempts! Redirecting...");
        navigate(`/course/${courseId}`);
      } else {
        alert(`Incorrect! (${3 - newAttempts} attempts left)`);
      }
    }
  };

  return (
    <div className="p-8 max-w-lg mx-auto bg-white rounded-lg shadow-md border mt-10">
      <div className="flex justify-between mb-4 text-red-500 font-bold">
        <span>Time: {timeLeft}s</span>
        <span>Attempts Left: {3 - wrongAttempts}</span>
      </div>
      <h2 className="text-2xl font-bold mb-6">{lesson.quiz.question}</h2>
      <div className="flex flex-col gap-3">
        {lesson.quiz.options.map((opt, i) => (
          <button key={i} onClick={() => handleAnswer(opt)} className="w-full p-4 bg-gray-100 hover:bg-indigo-100 border border-gray-200 rounded-lg text-left transition">
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
export default QuizPage;