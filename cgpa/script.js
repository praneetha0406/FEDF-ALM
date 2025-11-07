function generateFields() {
  const num = document.getElementById("numSubjects").value;
  const form = document.getElementById("marksForm");
  const subjectsDiv = document.getElementById("subjects");
  subjectsDiv.innerHTML = "";

  if (num > 0) {
    form.style.display = "block";
    for (let i = 1; i <= num; i++) {
      subjectsDiv.innerHTML += `
        <div>
          <label>Subject ${i} Grade Point (0–10):</label>
          <input type="number" id="sub${i}" min="0" max="10" step="0.1" required>
        </div>
      `;
    }
  } else {
    form.style.display = "none";
  }
}

function calculateCGPA() {
  const num = document.getElementById("numSubjects").value;
  let total = 0;

  for (let i = 1; i <= num; i++) {
    let gp = parseFloat(document.getElementById(`sub${i}`).value);
    if (isNaN(gp)) {
      alert("Please fill all grade points!");
      return;
    }
    total += gp;
  }

  const cgpa = (total / num).toFixed(2);
  document.getElementById("result").innerText = `Your CGPA is: ${cgpa}`;
}
