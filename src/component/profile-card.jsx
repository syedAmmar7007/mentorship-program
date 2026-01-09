const ProfileCard = ({ profile }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 grid grid-cols-2 gap-4">
      <Info label="Email" value={profile.email} />
      <br />
      <Info label="Batch" value={profile.batch} />
      <Info label="Start Date" value={profile.startDate} />
      <Info label="Progress Day" value={profile.progressDay} />
      <Info label="Certified" value={profile.certified ? "Yes" : "No"} />
    </div>
  );
};

const Info = ({ label, value }) => (
  <div>
    <p className="text-gray-600">{label}</p>
    <p className="font-semibold text-lg">{value}</p>
  </div>
);

export default ProfileCard;
