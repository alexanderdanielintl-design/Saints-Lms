import { Link } from 'react-router-dom';

const LessonView = ({ lesson, isCompleted, onDelete, courseId }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow border mb-6 relative">
      <button onClick={onDelete} className="absolute top-4 right-4 text-red-500 font-bold hover:underline">Delete</button>
      <h3 className="text-2xl font-bold mb-4">{lesson.title} {isCompleted && '✅'}</h3>
      <div className="aspect-video bg-black rounded overflow-hidden mb-4">
        <iframe className="w-full h-full" src={lesson.videoUrl} title="Video" allowFullScreen></iframe>
      </div>
      
      {!isCompleted ? (
        <Link to={`/quiz/${courseId}/${lesson.id}`} className="block text-center bg-green-600 text-white py-2 rounded font-bold">Start Quiz</Link>
      ) : (
        <p className="text-center text-gray-500 font-bold">Lesson Completed</p>
      )}
    </div>
  );
};
export default LessonView;