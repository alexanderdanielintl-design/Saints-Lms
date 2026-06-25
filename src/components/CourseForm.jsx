import { useState } from 'react';

const CourseForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [instructor, setInstructor] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !instructor) return;

    onAdd({
      id: Date.now(),
      title,
      instructor
    });

    setTitle('');
    setInstructor('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mb-8">
      <h2 className="text-xl font-bold mb-4">Add New Course</h2>
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Course Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <input
          type="text"
          placeholder="Instructor Name"
          value={instructor}
          onChange={(e) => setInstructor(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Add
        </button>
      </div>
    </form>
  );
};

export default CourseForm;
