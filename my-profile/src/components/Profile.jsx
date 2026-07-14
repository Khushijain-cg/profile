import { useState, useEffect } from "react";
import ProfileCard from "../components/ProfileCard";

function Profile() {
  const [likes, setLikes] = useState(0);
  const [status, setStatus] = useState("");

  useEffect(() => {
    document.title = `Khushi - ${likes} likes`;
  }, [likes]);

  return (
    <div className="profile-page">
      <input
        type="text"
        placeholder="Update your status..."
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="status-input"
      />

      <ProfileCard
        name="Khushi Jain"
        bio="A MERN STACK DEVELOPER."
        status={status}
        likes={likes}
        onLike={() => setLikes((prevLikes) => prevLikes + 1)}
      />
    </div>
  );
}

export default Profile;