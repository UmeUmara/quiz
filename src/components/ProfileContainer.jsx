import React from "react";
import ProfileHeader from "./ProfileHeader";
import ProfileStats from "./ProfileStats";

function ProfileContainer() {
  const user = {
    name: "Ume Umara",
    image: "https://funylifee.in/wp-content/uploads/2024/03/20240304_222904-1536x1536.jpg", 
    followers: 2430,
    posts: 55,
    likes: 592,
  };

  return (
    <div className="profile-container">
      <ProfileHeader name={user.name} image={user.image} />
      <ProfileStats followers={user.followers} posts={user.posts} likes={user.likes} />
    </div>
  );
}

export default ProfileContainer;