// Get the first argument
const arg = process.argv[2];

// Convert to number
const num = Number(arg);

// Check if it's a valid integer
if (!isNaN(num) && Number.isInteger(num)) {
  console.log("My number: " + num);
} else {
  console.log("Not a number");
}
