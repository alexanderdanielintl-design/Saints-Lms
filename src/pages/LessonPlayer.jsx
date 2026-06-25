import { useParams, Link } from 'react-router-dom';

function LessonPlayer({ courses, onResetLesson }) {
  const { courseId, lessonId } = useParams();
  const course = courses.find((c) => c.id === parseInt(courseId));
  const lesson = course?.lessons.find((l) => l.id === lessonId);

  const getEmbedUrl = (url) => {
    const videoId = url.split('v=')[1]?.split('&')[0];
    return `https://www.youtube.com/embed/${videoId}`;
  };

  if (!lesson) return <div className="p-8">Lesson not found.</div>;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <Link to={`/course/${courseId}`} className="text-blue-600 hover:underline mb-4 block">← Back to Course</Link>
      <h1 className="text-3xl font-bold mb-4">{lesson.title}</h1>
      <div className="aspect-video w-full mb-6">
        <iframe className="w-full h-full rounded-lg shadow-lg" src={getEmbedUrl(lesson.videoUrl)} allowFullScreen></iframe>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <p className="mb-4 text-gray-700">{lesson.content}</p>
        
        {/* If completed is true, show Retake. If false, show Take Quiz. */}
        {lesson.completed ? (
           <button onClick={() => onResetLesson(courseId, lessonId)} className="bg-amber-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-amber-700">
             Retake Lesson
           </button>
        ) : (
           <Link to={`/quiz/${courseId}/${lessonId}`} className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700">
             Take Quiz
           </Link>
        )}
      </div>
    </div>
  );
}
export default LessonPlayer;