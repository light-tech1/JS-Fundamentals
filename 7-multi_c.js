// Get first argument
const x = Number(process.argv[2]);

// Check if valid integer
if (!Number.isInteger(x)) {
  console.log("Missing number of occurrences");
} else {
  for (let i = 0; i < x; i++) {
    console.log("C is fun");
  }
}
