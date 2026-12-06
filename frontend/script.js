const API_URL = 'http://localhost:5000/api/students';
const form = document.getElementById('studentForm');
const message = document.getElementById('message');
const list = document.getElementById('list');

// GET: ask the server for data and show it
async function loadStudents() {
  try {
    const response = await fetch(API_URL);
    const students = await response.json();
    if (!response.ok) throw new Error(students.message);
    list.innerHTML = '';
    students.forEach((s) => {
      const item = document.createElement('li');
      item.textContent = `${s.name} | ${s.email} | ${s.course}`;
      list.appendChild(item);
    });
  } catch (error) {
    message.textContent = 'Could not load students: ' + error.message;
  }
}

// POST: send the form data to the server
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const student = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    course: document.getElementById('course').value
  };
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message);
    message.textContent = 'Saved!';
    form.reset();
    loadStudents();
  } catch (error) {
    message.textContent = 'Error: ' + error.message;
  }
});

loadStudents();