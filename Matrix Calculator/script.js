function generateMatrices() {
  const rows = parseInt(document.getElementById("rows").value);
  const cols = parseInt(document.getElementById("cols").value);

  const container = document.getElementById("matrix-container");
  container.innerHTML = "";

  container.innerHTML += "<h3>Matrix A:</h3>" + createMatrix("A", rows, cols);
  container.innerHTML += "<h3>Matrix B:</h3>" + createMatrix("B", rows, cols);

  document.getElementById("operations").style.display = "block";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result-title").innerText = "";
}

function createMatrix(prefix, rows, cols) {
  let html = "<table>";
  for (let i = 0; i < rows; i++) {
    html += "<tr>";
    for (let j = 0; j < cols; j++) {
      html += `<td><input type="number" id="${prefix}${i}${j}" value="0"></td>`;
    }
    html += "</tr>";
  }
  html += "</table>";
  return html;
}

function calculate(type) {
  const rows = parseInt(document.getElementById("rows").value);
  const cols = parseInt(document.getElementById("cols").value);
  let A = [], B = [];

  // Read matrix A and B
  for (let i = 0; i < rows; i++) {
    A[i] = [];
    B[i] = [];
    for (let j = 0; j < cols; j++) {
      A[i][j] = parseFloat(document.getElementById(`A${i}${j}`).value);
      B[i][j] = parseFloat(document.getElementById(`B${i}${j}`).value);
    }
  }

  let result = [];

  if (type === "add" || type === "subtract") {
    for (let i = 0; i < rows; i++) {
      result[i] = [];
      for (let j = 0; j < cols; j++) {
        result[i][j] = type === "add" ? A[i][j] + B[i][j] : A[i][j] - B[i][j];
      }
    }
  } else if (type === "multiply") {
    result = Array.from({ length: rows }, () => Array(cols).fill(0));
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        for (let k = 0; k < cols; k++) {
          result[i][j] += A[i][k] * B[k][j];
        }
      }
    }
  }

  displayResult(result, type);
}

function displayResult(matrix, type) {
  const title =
    type === "add"
      ? "Result: A + B"
      : type === "subtract"
      ? "Result: A - B"
      : "Result: A × B";

  document.getElementById("result-title").innerText = title;

  let html = "<table>";
  for (let i = 0; i < matrix.length; i++) {
    html += "<tr>";
    for (let j = 0; j < matrix[i].length; j++) {
      html += `<td><b>${matrix[i][j]}</b></td>`;
    }
    html += "</tr>";
  }
  html += "</table>";

  document.getElementById("result").innerHTML = html;
}
