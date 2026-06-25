import { Link } from 'react-router-dom';

function CompletedLessonsList({ courses }) {
  // Flatten all completed lessons into one array
  const completed = courses.flatMap(c => 
    c.lessons.filter(l => l.completed).map(l => ({ ...l, courseId: c.id }))
  );

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">My Completed Lessons</h1>
      {completed.length === 0 ? <p>No lessons completed yet.</p> : (
        <div className="grid gap-4">
          {completed.map(l => (
            <div key={l.id} className="p-4 bg-white border rounded-lg shadow-sm flex justify-between items-center">
              <span>{l.title}</span>
              <Link to={`/lesson/${l.courseId}/${l.id}`} className="text-indigo-600 font-bold">Review Lesson</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default CompletedLessonsList;