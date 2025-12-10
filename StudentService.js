const API_URL = "http://localhost:8081/students";

// Get all students
export async function getStudents() {
  const response = await fetch(API_URL);
  return response.json();
}

// Add new student
export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student),
  });
  return response.json();
}

// Delete student
export async function deleteStudent(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
}
