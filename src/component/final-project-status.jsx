const FinalProjectStatus = ({ project }) => {
  if (!project) return null;

  return (
    <div className="mt-4 p-4 border rounded">
      <p>
        <strong>Status:</strong>
        {project.certifiedStatus ? "Certified ✅" : "Under Review ⏳"}
      </p>

      <video src={project.fileURL} controls className="mt-2 w-full max-h-64" />
    </div>
  );
};

export default FinalProjectStatus;
