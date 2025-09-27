const DAILY_RATE = 350;

/**
 * Calculates the booking subtotal based on the number of days entered
 * and displays the result on the webpage.
 */
function calculateSubtotal() {
  const daysElement = document.getElementById("daysInput");

  // Retrieve the value and use parseInt() to ensure it's treated as a number
  const days = parseInt(daysElement.value);

  // Basic input validation: Check if input is a valid positive number
  if (isNaN(days) || days <= 0) {
    console.error("Please enter a valid number of days (1 or more).");
    const outputElement = document.getElementById("subtotalOutput");
    outputElement.textContent = "Invalid Input";
    return;
  }

  // Calculate the subtotal
  const subtotal = days * DAILY_RATE;

  // Update the DOM to display the formatted subtotal
  const outputElement = document.getElementById("subtotalOutput");
  outputElement.textContent = "£" + subtotal.toFixed(2);
}
