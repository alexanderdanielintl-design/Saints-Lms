import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const CourseDetails = ({ courses, onAddLesson, onDeleteLesson }) => {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));
  
  const [formData, setFormData] = useState({
    title: '', videoUrl: '', question: '', options: '', correctAnswer: ''
  });

  if (!course) return <div className="p-8">Course not found!</div>;

  const getEmbedUrl = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : url;
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const newLesson = {
      title: formData.title,
      videoUrl: getEmbedUrl(formData.videoUrl),
      quiz: {
        question: formData.question, // Updated to match previous QuizPage naming
        options: formData.options.split(',').map(opt => opt.trim()),
        correctAnswer: formData.correctAnswer.trim() // Updated to match previous QuizPage naming
      }
    };
    onAddLesson(course.id, newLesson);
    setFormData({ title: '', videoUrl: '', question: '', options: '', correctAnswer: '' });
  };

  const progress = course.lessons?.length > 0 
    ? Math.round((course.lessons.filter(l => l.completed).length / course.lessons.length) * 100) 
    : 0;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 h-6 rounded-full mb-8 overflow-hidden border">
        <div className="bg-green-500 h-6 transition-all duration-500" style={{ width: `${progress}%` }}></div>
        <p className="text-center text-xs font-bold -mt-5">{progress}% Complete</p>
      </div>

      {/* Admin Add Lesson Form */}
      <form onSubmit={handleAdd} className="mb-8 p-6 bg-white rounded-lg border shadow-sm">
        <h2 className="text-xl font-bold mb-4">Add Lesson & Quiz</h2>
        <input className="w-full p-2 mb-2 border rounded" placeholder="Lesson Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" placeholder="YouTube Video URL" value={formData.videoUrl} onChange={e => setFormData({...formData, videoUrl: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" placeholder="Quiz Question" value={formData.question} onChange={e => setFormData({...formData, question: e.target.value})} required />
        <input className="w-full p-2 mb-2 border rounded" placeholder="Options (comma separated, e.g. A, B, C)" value={formData.options} onChange={e => setFormData({...formData, options: e.target.value})} required />
        <input className="w-full p-2 mb-4 border rounded" placeholder="Correct Answer" value={formData.correctAnswer} onChange={e => setFormData({...formData, correctAnswer: e.target.value})} required />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add Lesson & Quiz</button>
      </form>

      {/* Lesson List */}
      <div className="grid grid-cols-1 gap-6">
        {course.lessons?.map(l => (
          <div key={l.id} className="p-4 border bg-white rounded shadow-sm flex justify-between items-center">
            <div>
              <span className="font-semibold block">{l.title}</span>
              <span className="text-xs text-gray-500">{l.completed ? 'Status: Completed ✅' : 'Status: Pending ⏳'}</span>
              <button 
                onClick={() => onDeleteLesson(course.id, l.id)} 
                className="block mt-2 text-red-500 text-xs underline"
              >
                Delete Lesson
              </button>
            </div>
            {!l.completed ? (
              <Link to={`/lesson/${course.id}/${l.id}`} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Start Lesson</Link>
            ) : (
              <span className="text-green-600 font-bold border px-3 py-1 rounded">Done</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseDetails;