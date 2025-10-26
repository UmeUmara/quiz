import React from "react";

function ProfileHeader({ image, name }) {
  return (
    <div className="profile-header">
      <img className="avatar" src={image} alt={`${name} avatar`} />
      <h2 className="profile-name">{name}</h2>
    </div>
  );
}

export default ProfileHeader;