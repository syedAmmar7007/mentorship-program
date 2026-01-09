const SubmissionList = ({ submissions }) => {
  if (!submissions.length)
    return <p className="text-gray-500">No submissions yet</p>;

  return (
    <div className="grid grid-cols-3 gap-4 mt-4">
      {submissions.map((s, i) => (
        <div key={i} className="border rounded p-2">
          {s.fileType === "video" ? (
            <video src={s.fileURL} controls className="w-full h-32" />
          ) : (
            <img src={s.fileURL} alt="" className="w-full h-32 object-cover" />
          )}
          <p className="text-xs text-center mt-1">Day {s.dayNumber}</p>
        </div>
      ))}
    </div>
  );
};

export default SubmissionList;
