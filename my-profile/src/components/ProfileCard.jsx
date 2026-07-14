import Skills from "./Skills";
import "./Profile.css";

function ProfileCard({
  name,
  bio,
  likes,
  status,
  onLike,
}) {
  return (
    <div className="profile-card">
      <img
        src="https://as1.ftcdn.net/v2/jpg/01/16/24/44/1000_F_116244459_pywR1e0T3H7FPk3LTMjG6jsL3UchDpht.jpg"
        alt="Profile"
        className="profile-img"
      />

      <h2>{name}</h2>

      <p className="bio">{bio}</p>

      <div className="status-box">
        <h4>Status</h4>
        <p>{status || "Learning React "}</p>
      </div>

      <div className="like-section">
        <span className="like-count">
          ❤️ {likes} Likes
        </span>

        <button
          className="like-btn"
          onClick={onLike}
        >
          ❤️ Like
        </button>
      </div>

      <Skills />
    </div>
  );
}

export default ProfileCard;