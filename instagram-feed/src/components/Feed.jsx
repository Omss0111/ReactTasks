import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  UserCircle,
} from "lucide-react";
import "./Feed.css";

const posts = [
  {
    id: 1,
    username: "john_doe",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700",
    likes: 362,
    caption: "Beautiful fashion collection",
    hashtags: "#fashion #style",
  },
  {
    id: 2,
    username: "travel_world",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=700",
    likes: 450,
    caption: "Explore the beautiful world",
    hashtags: "#travel #nature",
  },
  {
    id: 3,
    username: "food_lovers",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700",
    likes: 520,
    caption: "Healthy and delicious food",
    hashtags: "#food #healthy",
  },
  {
    id: 4,
    username: "nature_photography",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=700",
    likes: 680,
    caption: "Nature is always beautiful",
    hashtags: "#nature #photography",
  },
  {
    id: 5,
    username: "city_lifestyle",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=700",
    likes: 275,
    caption: "City lights and beautiful nights",
    hashtags: "#city #night",
  },
  {
    id: 6,
    username: "fitness_zone",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700",
    likes: 720,
    caption: "Stay fit and stay strong",
    hashtags: "#fitness #gym",
  },
  {
    id: 7,
    username: "car_collection",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700",
    likes: 850,
    caption: "Dream car collection",
    hashtags: "#cars #automobile",
  },
  {
    id: 8,
    username: "architecture_world",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=700",
    likes: 390,
    caption: "Amazing architecture",
    hashtags: "#architecture #design",
  },
  {
    id: 9,
    username: "beach_life",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700",
    likes: 610,
    caption: "Enjoy every moment",
    hashtags: "#beach #vacation",
  },
  {
    id: 10,
    username: "photography_world",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=700",
    likes: 950,
    caption: "Capture the best moments",
    hashtags: "#photography #sunrise",
  },
];

function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(false);

  return (
    <div className="post-card">
      <div className="post-header">
        <div className="user-info">
          <UserCircle size={30} />
          <span>{post.username}</span>
        </div>
        <button className="follow-btn" onClick={() => setFollowing(!following)}>
          {following ? "Following" : "Follow"}
        </button>
        <MoreHorizontal size={20} />
      </div>

      <div className="post-image">
        <img src={post.image} alt={post.caption} />
      </div>

      <div className="post-actions">
        <div className="left-actions">
          <Heart
            size={23}
            className={liked ? "liked" : ""}
            fill={liked ? "red" : "none"}
            onClick={() => setLiked(!liked)}
          />
          <MessageCircle size={23} />
          <Send size={23} />
        </div>
        <Bookmark
          size={23}
          fill={saved ? "black" : "none"}
          onClick={() => setSaved(!saved)}
        />
      </div>

      <div className="likes">
        <Heart size={13} fill="black" />
        <span>{post.likes + (liked ? 1 : 0)} likes</span>
      </div>

      <div className="post-caption">
        <span>{post.username}</span>
        <p>
          {post.caption}
          <a href="#hashtags"> {post.hashtags}</a>
        </p>
      </div>
    </div>
  );
}

function Feed() {
  return (
    <div className="feed-container">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default Feed;
