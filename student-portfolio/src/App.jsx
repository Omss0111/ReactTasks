import { useState } from "react";
import "./App.css";

const App = () => {
  const [student, setStudent] = useState({
    name: "Om Sawant",
    age: 23,
    degree: "B.Tech",
    college: "ABC College",
    photo: "https://static.vecteezy.com/system/resources/thumbnails/063/477/529/small/neutral-gray-silhouette-of-male-avatar-defoult-photo-placeholder-with-short-hair-for-anonymous-profile-picture-with-minimalist-style-suitable-for-various-social-media-platforms-and-websites-vector.jpg",
  });
  const [skills, setSkills] = useState(["Java", "React", "MySQL"]);
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Photo Library App",
      description: "Photo gallery using React useState.",
    },
  ]);
  const [editMode, setEditMode] = useState(false);

  const [showDetails, setShowDetails] = useState(true);
  const [formData, setFormData] = useState(student);
  const [newSkill, setNewSkill] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDesc, setProjectDesc] = useState("");

  const startEdit = () => {
    setFormData(student);
    setEditMode(true);
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const saveProfile = () => {
    if (formData.name.trim() === "") return;
    setStudent({
      ...formData,
      photo: formData.photo.trim() || student.photo,
    });
    setEditMode(false);
  };

  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed === "" || skills.includes(trimmed)) return;
    setSkills([...skills, trimmed]);
    setNewSkill("");
  };

  const removeSkill = (skillName) => {
    setSkills(skills.filter((skill) => skill !== skillName));
  };

  const addProject = () => {
    if (projectTitle.trim() === "") return;
    const newProject = {
      id: Date.now(),
      title: projectTitle.trim(),
      description: projectDesc.trim() || "No description provided.",
    };
    setProjects([newProject, ...projects]);
    setProjectTitle("");
    setProjectDesc("");
  };

  const removeProject = (id) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  return (
    <div className="portfolio-container">
      <div className="card profile-card">
        <div className="profile-header">
          <img
            src={student.photo}
            alt={student.name}
            className="profile-photo"
          />
          <div className="profile-title">
            <h1>{student.name}</h1>
            <p className="subtitle">
              {student.degree} • {student.college}
            </p>
            <div className="profile-actions">
              <button
                className="btn-secondary"
                onClick={() => setShowDetails(!showDetails)}
              >
                {showDetails ? "Hide Details" : "Show Details"}
              </button>
              {!editMode && (
                <button className="btn-primary" onClick={startEdit}>
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>

        {showDetails && !editMode && (
          <div className="details-grid">
            <div className="detail-item">
              <span className="label">Name</span>
              <span className="value">{student.name}</span>
            </div>
            <div className="detail-item">
              <span className="label">Age</span>
              <span className="value">{student.age} years</span>
            </div>
            <div className="detail-item">
              <span className="label">Degree</span>
              <span className="value">{student.degree}</span>
            </div>
            <div className="detail-item">
              <span className="label">College</span>
              <span className="value">{student.college}</span>
            </div>
          </div>
        )}

        {editMode && (
          <div className="edit-form">
            <h3>Edit Profile Information</h3>
            <div className="form-grid">
              <input
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleProfileChange}
              />
              <input
                name="age"
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={handleProfileChange}
              />
              <input
                name="degree"
                placeholder="Degree"
                value={formData.degree}
                onChange={handleProfileChange}
              />
              <input
                name="college"
                placeholder="College"
                value={formData.college}
                onChange={handleProfileChange}
              />
              <input
                className="full-width"
                name="photo"
                type="url"
                placeholder="Profile photo URL"
                value={formData.photo}
                onChange={handleProfileChange}
              />
            </div>
            <div className="form-actions">
              <button className="btn-success" onClick={saveProfile}>
                Save
              </button>
              <button className="btn-cancel" onClick={() => setEditMode(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h2>Technical Skills ({skills.length})</h2>
        <div className="inline-form">
          <input
            type="text"
            placeholder="Add a skill"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
          />
          <button className="btn-primary" onClick={addSkill}>
            Add Skill
          </button>
        </div>
        <div className="skills-list">
          {skills.map((skill) => (
            <span className="skill-badge" key={skill}>
              {skill}
              <button
                className="remove-chip"
                onClick={() => removeSkill(skill)}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Projects Completed ({projects.length})</h2>
        <div className="project-form">
          <input
            type="text"
            placeholder="Project title"
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Short description"
            value={projectDesc}
            onChange={(e) => setProjectDesc(e.target.value)}
          />
          <button className="btn-primary" onClick={addProject}>
            Add Project
          </button>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <button
                className="btn-danger"
                onClick={() => removeProject(project.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
