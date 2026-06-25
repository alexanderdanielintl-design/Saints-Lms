import { useNavigate, useParams } from 'react-router-dom';

export default function CompletedLesson({ courses, onReset }) {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  // Retrieve the course and lesson data to display the title
  const course = courses.find(c => c.id === parseInt(courseId));
  const lesson = course?.lessons.find(l => l.id === lessonId);

  if (!lesson) {
    return <div className="p-8 text-center">Lesson not found.</div>;
  }

  return (
    <div className="p-8 text-center bg-white shadow-lg rounded-xl border border-gray-100 max-w-md mx-auto mt-10">
      <div className="text-5xl mb-4">🎉</div>
      <h1 className="text-2xl font-bold text-green-600 mb-2">Lesson Completed!</h1>
      <p className="text-gray-600 mb-8">
        You have successfully mastered: <br/> 
        <strong className="text-gray-900">{lesson.title}</strong>
      </p>

      <div className="flex flex-col gap-3">
        {/* Retake Lesson: Calls onReset to set completed: false, then redirects to start */}
        <button 
          onClick={() => { 
            onReset(courseId, lessonId); 
            navigate(`/lesson/${courseId}/${lessonId}`); 
          }} 
          className="bg-amber-600 text-white p-3 rounded-lg font-bold hover:bg-amber-700 transition shadow-sm"
        >
          Retake Lesson
        </button>

        {/* View Progress: Redirects to the list page */}
        <button 
          onClick={() => navigate('/completed-lessons')} 
          className="bg-gray-100 text-gray-700 p-3 rounded-lg font-bold hover:bg-gray-200 transition"
        >
          View All Completed
        </button>
      </div>
    </div>
  );
}