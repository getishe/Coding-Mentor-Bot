const label = document.getElementById("candidate1Label");
const label2 = document.getElementById("candidate2Label");
const label3 = document.getElementById("candidate3Label");

const button1 = document.getElementById("Ethiopia");
const button2 = document.getElementById("Kenya");
const button3 = document.getElementById("Uganda");
const displayResultsButton = document.getElementById("displayResultsButton");

let poll = new Map();
const addOption = (option) => {
  let result;
  if (!option) {
    return `Option cannot be empty.`;
  } else if (poll.has(option)) {
    return `Option "${option}" already exists.`;
  }
  poll.set(option, new Set());
  result = `Option "${option}" added to the poll.`;

  return result;
};

const vote = (option, voterId) => {
  if (!poll.has(option)) {
    return `Option "${option}" does not exist.`;
  }
  if (poll.has(option)) {
    if (poll.get(option).has(voterId)) {
      return `Voter ${voterId} has already voted for "${option}".`;
    }
  }
  poll.get(option).add(voterId);
  return `Voter ${voterId} voted for "${option}".`;
};

const displayResults = () => {
  const resultLines = ["Poll Results:"];

  for (const [option, voters] of poll) {
    resultLines.push(`${option}: ${voters.size} votes`);
  }

  return resultLines.join("\n");
};

addOption("Ethiopia");
addOption("Kenya");
addOption("Uganda");

button1.addEventListener("click", () => {
  const voterId = prompt("Enter your voter ID:");
  const result = vote("Ethiopia", voterId);
  document.getElementById("EthiopiaVotes").textContent =
    `Ethiopia: ${poll.get("Ethiopia").size} votes`;
  alert(result);
  // alert(results);
});

button2.addEventListener("click", () => {
  const voterId = prompt("Enter your voter ID:");
  const result = vote("Kenya", voterId);
  document.getElementById("KenyaVotes").textContent =
    `Kenya: ${poll.get("Kenya").size} votes`;
  alert(result);
  // alert(results);
});

button3.addEventListener("click", () => {
  const voterId = prompt("Enter your voter ID:");
  const result = vote("Uganda", voterId);
  document.getElementById("UgandaVotes").textContent =
    `Uganda: ${poll.get("Uganda").size} votes`;
  alert(result);
  // alert(results);
});
displayResultsButton.addEventListener("click", () => {
  if (poll.size > 0) {
    const results = displayResults();
    alert(results);
    console.log(results);
  } else {
    alert("No votes have been cast yet.");
  }
});

// console.log(poll);
// console.log(poll.clear());
// console.log(poll);
