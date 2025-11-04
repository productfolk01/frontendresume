import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    skills: "",
    resumeFile: null,
    photo: null,
  });

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resumeFile" || name === "photo") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // ✅ Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    try {
      const res = await axios.post("https://new-1-8so5.onrender.com/", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.message);
    } catch (err) {
      console.error("❌ Error submitting form:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="form-container d-flex align-items-center justify-content-center min-vh-100">
      <div
        className="card shadow-lg border-0 rounded-4 p-4"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <h2 className="text-center mb-4 text-primary fw-bold">
          📄 Resume Submission Form
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-control form-control-lg"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control form-control-lg"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Skills */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Skills</label>
            <textarea
              name="skills"
              rows="3"
              className="form-control"
              placeholder="List your skills (e.g., JavaScript, React, Communication)"
              value={formData.skills}
              onChange={handleChange}
            ></textarea>
          </div>

          {/* Resume Upload */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Upload Resume (PDF/DOC)
            </label>
            <input
              type="file"
              name="resumeFile"
              accept=".pdf,.doc,.docx"
              className="form-control"
              onChange={handleChange}
              required
            />
          </div>

          {/* Photo Upload */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Upload Profile Photo</label>
            <input
              type="file"
              name="photo"
              accept="image/*"
              className="form-control"
              onChange={handleChange}
              required
            />
            {formData.photo && (
              <div className="text-center mt-3">
                <img
                  src={URL.createObjectURL(formData.photo)}
                  alt="Preview"
                  className="img-thumbnail rounded-circle shadow-sm"
                  width="120"
                  height="120"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="d-grid mt-4">
            <button
              type="submit"
              className="btn btn-primary btn-lg fw-semibold shadow-sm"
              style={{ borderRadius: "30px" }}
            >
              Submit Resume 🚀
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
