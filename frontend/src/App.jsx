
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

// Django API URL
const API_URL = "http://127.0.0.1:8000/api/students/";

function App() {

  // Store all students
  const [students, setStudents] = useState([]);

  // Store form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    course: ""
  });

  // Store editing student ID
  const [editId, setEditId] = useState(null);

  // Search input
  const [search, setSearch] = useState("");

  // Fetch students from Django
  const fetchStudents = async () => {

    try {

      const response = await axios.get(API_URL);

      setStudents(response.data);

    } catch (error) {

      console.error("Fetch error:", error);

    }

  };

  // Run when component loads
  useEffect(() => {

    fetchStudents();

  }, []);

  // Handle form input
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  // Add or update student
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data = {
        ...formData,
        age: Number(formData.age)
      };

      if (editId) {

        // UPDATE student
        await axios.put(
          `${API_URL}${editId}/`,
          data
        );

        alert("Student updated successfully!");

      } else {

        // ADD student
        await axios.post(API_URL, data);

        alert("Student added successfully!");

      }

      // Clear form
      setFormData({
        name: "",
        email: "",
        age: "",
        course: ""
      });

      setEditId(null);

      // Refresh student list
      fetchStudents();

    } catch (error) {

      console.error("Submit error:", error.response?.data || error);

      alert(
        JSON.stringify(
          error.response?.data || "Something went wrong"
        )
      );

    }

  };

  // Edit student
  const handleEdit = (student) => {

    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      course: student.course
    });

    setEditId(student.id);

  };

  // Delete student
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(`${API_URL}${id}/`);

      alert("Student deleted successfully!");

      fetchStudents();

    } catch (error) {

      console.error("Delete error:", error);

    }

  };

  // Cancel editing
  const handleCancel = () => {

    setEditId(null);

    setFormData({
      name: "",
      email: "",
      age: "",
      course: ""
    });

  };

  // Search students
  const filteredStudents = students.filter((student) => {

    const searchValue = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchValue) ||
      student.email.toLowerCase().includes(searchValue) ||
      student.course.toLowerCase().includes(searchValue)
    );

  });

  return (

    <div className="container">

      <header>
        <h1>Student Management System</h1>
      </header>

      {/* Student Form */}

      <div className="form-section">

        <h2>
          {editId ? "Update Student" : "Add New Student"}
        </h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Student Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter student name"
              value={formData.name}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-group">

            <label>Age</label>

            <input
              type="number"
              name="age"
              placeholder="Enter age"
              value={formData.age}
              onChange={handleChange}
              min="1"
              required
            />

          </div>

          <div className="form-group">

            <label>Course</label>

            <input
              type="text"
              name="course"
              placeholder="Enter course"
              value={formData.course}
              onChange={handleChange}
              required
            />

          </div>

          <div className="form-buttons">

            <button type="submit" className="submit-btn">

              {editId ? "Update Student" : "Add Student"}

            </button>

            {editId && (

              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>

            )}

          </div>

        </form>

      </div>

      {/* Student List */}

      <div className="table-section">

        <div className="table-heading">

          <h2>Student Details</h2>

          <span>Total Students: {students.length}</span>

        </div>

        {/* Search */}

        <input
          type="text"
          className="search-input"
          placeholder="Search by name, email or course..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-container">

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredStudents.map((student) => (

                <tr key={student.id}>

                  <td>{student.id}</td>

                  <td>{student.name}</td>

                  <td>{student.email}</td>

                  <td>{student.age}</td>

                  <td>{student.course}</td>

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

              {filteredStudents.length === 0 && (

                <tr>

                  <td colSpan="6" className="empty-message">

                    No students found

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default App;