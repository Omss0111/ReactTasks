import { useState } from "react";
import "./App.css";

const App = () => {
  const [photos, setPhotos] = useState([
    {
      id: 1,
      title: "Mountain Sunrise",
      url: "https://picsum.photos/id/1018/600/400",
    },
    {
      id: 2,
      title: "Calm Ocean",
      url: "https://picsum.photos/id/1015/600/400",
    },
    {
      id: 3,
      title: "Forest Trail",
      url: "https://picsum.photos/id/1043/600/400",
    },
  ]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const addPhoto = () => {
    if (title.trim() === "" || url.trim() === "") return;
    const newPhoto = {
      id: Date.now(),
      title: title.trim(),
      url: url.trim(),
    };
    setPhotos([newPhoto, ...photos]);
    setTitle("");
    setUrl("");
    setShowForm(false);
  };

  const deletePhoto = (id) => {
    setPhotos(photos.filter((photo) => photo.id !== id));
    setFavorites(favorites.filter((favId) => favId !== id));
    if (selectedPhoto && selectedPhoto.id === id) {
      setSelectedPhoto(null);
    }
  };

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favId) => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  const visiblePhotos = photos.filter((photo) => {
    const matchesSearch = photo.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter = filter === "all" || favorites.includes(photo.id);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-container">
      <div className="header">
        <div>
          <h1>Photo Library</h1>
          <p className="photo-count">
            Total Photos: {photos.length} | Favorites: {favorites.length}
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close Form" : "+ Add Photo"}
        </button>
      </div>

      {showForm && (
        <div className="add-form">
          <input
            type="text"
            placeholder="Enter photo title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="url"
            placeholder="Enter image URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <button className="btn-submit" onClick={addPhoto}>
            Save Photo
          </button>
        </div>
      )}

      <div className="controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search photos by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-buttons">
          <button
            className={filter === "all" ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter("all")}
          >
            All Photos
          </button>
          <button
            className={
              filter === "favorites" ? "filter-btn active" : "filter-btn"
            }
            onClick={() => setFilter("favorites")}
          >
            Favorites ({favorites.length})
          </button>
        </div>
      </div>

      <div className="photo-grid">
        {visiblePhotos.map((photo) => {
          const isFav = favorites.includes(photo.id);
          return (
            <div className="photo-card" key={photo.id}>
              <img
                src={photo.url}
                alt={photo.title}
                className="photo-img"
                onClick={() => setSelectedPhoto(photo)}
              />
              <div className="photo-info">
                <h3 onClick={() => setSelectedPhoto(photo)}>{photo.title}</h3>
                <div className="photo-actions">
                  <button
                    className={isFav ? "fav-btn favorited" : "fav-btn"}
                    onClick={() => toggleFavorite(photo.id)}
                  >
                    {isFav ? "♥" : "♡"}
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deletePhoto(photo.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedPhoto && (
        <div className="modal-overlay" onClick={() => setSelectedPhoto(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedPhoto(null)}
            >
              ✕
            </button>
            <img
              src={selectedPhoto.url}
              alt={selectedPhoto.title}
              className="modal-img"
            />
            <h2>{selectedPhoto.title}</h2>
            <p className="modal-status">
              {favorites.includes(selectedPhoto.id)
                ? "Favorite ♥"
                : "Not in Favorites"}
            </p>
            <p className="modal-url">{selectedPhoto.url}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
