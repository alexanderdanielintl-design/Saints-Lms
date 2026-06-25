import { Link } from 'react-router-dom';

const CourseCard = ({ id, title, lessons, onDelete }) => {
  const completed = lessons?.filter(l => l.completed).length || 0;
  const total = lessons?.length || 0;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="text-gray-600 mb-2">{total} Lessons</p>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
        <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="flex gap-2">
        <Link to={`/course/${id}`} className="bg-blue-500 text-white px-4 py-2 rounded">View Course</Link>
        <button onClick={onDelete} className="text-red-500 text-sm hover:underline">Delete</button>
      </div>
    </div>
  );
};
export default CourseCard;