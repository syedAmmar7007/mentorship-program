const ProgressBar = ({ progress, total }) => {
  const percent = (progress / total) * 100;

  return (
    <div>
      <p className="text-gray-700 mb-2">
        Day {progress} of {total}
      </p>
      <div className="w-full h-4 bg-gray-200 rounded-full">
        <div
          className="h-4 bg-blue-500 rounded-full transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
