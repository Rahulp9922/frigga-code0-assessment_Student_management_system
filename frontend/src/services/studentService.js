const API_URL = "http://localhost:5000/api/students";

async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}

export async function getStudents(search = "") {
  const url = `${API_URL}?search=${encodeURIComponent(search)}`;
  const response = await fetch(url);
  return handleResponse(response);
}

export async function createStudent(studentData) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(studentData)
  });
  return handleResponse(response);
}

export async function updateStudent(id, studentData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(studentData)
  });
  return handleResponse(response);
}

export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
  return handleResponse(response);
}
