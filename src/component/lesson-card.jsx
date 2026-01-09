const LessonCard = ({ lesson, loading, onComplete, completed }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <span className="text-2xl font-bold ">
        {loading ? "Loading lesson..." : lesson?.title || "No lesson available"}
      </span>

      <p className="text-gray-700 mt-2">
        {loading
          ? "Please wait..."
          : lesson?.content || "Lesson content will appear here."}
      </p>

      {!loading && lesson && (
        <button
          onClick={onComplete}
          disabled={completed}
          className={`mt-4 px-4 py-2 rounded text-white ${
            completed
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {completed ? "Program Completed" : "Mark Lesson Complete"}
        </button>
      )}
    </div>
  );
};

export default LessonCard;
