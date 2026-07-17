function calculate(operation, a, b) {
  const numA = Number(a);
  const numB = Number(b);

  if (Number.isNaN(numA) || Number.isNaN(numB)) {
    throw new Error("Both inputs must be valid numbers.");
  }

  switch (operation) {
    case "add":
      return numA + numB;
    case "subtract":
      return numA - numB;
    case "multiply":
      return numA * numB;
    case "divide":
      if (numB === 0) {
        throw new Error("Cannot divide by zero.");
      }
      return numA / numB;
    default:
      throw new Error(
        "Invalid operation. Use one of: add, subtract, multiply, divide."
      );
  }
}

function main() {
  const [, , operation, a, b] = process.argv;

  if (!operation || a === undefined || b === undefined) {
    console.log("Usage: node calculator.js <operation> <number1> <number2>");
    console.log("Operations: add, subtract, multiply, divide");
    process.exit(1);
  }

  try {
    const result = calculate(operation, a, b);
    console.log(result);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { calculate };
