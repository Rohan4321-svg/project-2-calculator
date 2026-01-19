function calculate(operation) {
  const num1 = document.getElementById("num1").value.trim();
  const num2 = document.getElementById("num2").value.trim();
  const resultDiv = document.getElementById("result");

  // Input validation
  if (num1 === "" || num2 === "") {
    resultDiv.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(num1);
  const b = Number(num2);

  if (isNaN(a) || isNaN(b)) {
    resultDiv.textContent = "Inputs must be valid numbers.";
    return;
  }

  let result;

  switch (operation) {
    case "add":
      result = a + b;
      break;
    case "subtract":
      result = a - b;
      break;
    case "multiply":
      result = a * b;
      break;
    case "divide":
      if (b === 0) {
        resultDiv.textContent = "Division by zero is not allowed.";
        return;
      }
      result = a / b;
      break;
    default:
      resultDiv.textContent = "Unknown operation.";
      return;
  }

  resultDiv.textContent = `Result: ${result}`;
}
