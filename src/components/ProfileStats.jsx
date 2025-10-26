import React from "react";

function ProfileStats({ followers, posts, likes }) {
  return (
    <div className="profile-stats">
      <div className="stat">
        <div className="stat-number">{followers}</div>
        <div className="stat-label">Followers</div>
      </div>

      <div className="stat">
        <div className="stat-number">{posts}</div>
        <div className="stat-label">Posts</div>
      </div>

      <div className="stat">
        <div className="stat-number">{likes}</div>
        <div className="stat-label">Likes</div>
      </div>
    </div>
  );
}

export default ProfileStats;