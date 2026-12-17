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
  // let hasVoted = false;
  if (!poll.has(option)) {
    return `Option "${option}" does not exist.`;
  }
  //   // if you want to allow voters to vote for single options,
  // you can remove this condition and this just fot check if the voter has already voted for the specific option
  //////////////////////////////////////
  if ([...poll.values()].some((voters) => voters.has(voterId.trim()))) {
    hasVoted = true;
    return `Voter ${voterId} has already voted for
    for other candidate. Each voter can only vote once.`;
  }
  // if you want to allow voters to vote for single options,
  // you can remove this condition and this just fot check if the voter has already voted for the specific option.
  /////////////////////////////////////////////

  if (poll.has(option)) {
    if (poll.get(option).has(voterId.trim())) {
      return `Voter ${voterId} has already voted for "${option}".`;
    }
  }
  poll.get(option).add(voterId.trim());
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
  if (!voterId || voterId.trim() === "") {
    alert("Voter ID cannot be empty.");
    return;
  }
  const result = vote("Ethiopia", voterId);
  document.getElementById("EthiopiaVotes").textContent =
    `Ethiopia: ${poll.get("Ethiopia").size} votes`;
  alert(result);
  // alert(results);
});

button2.addEventListener("click", () => {
  const voterId = prompt("Enter your voter ID:");
  if (!voterId || voterId.trim() === "") {
    alert("Voter ID cannot be empty.");
    return;
  }
  const result = vote("Kenya", voterId);
  document.getElementById("KenyaVotes").textContent =
    `Kenya: ${poll.get("Kenya").size} votes`;
  alert(result);
  // alert(results);
});

button3.addEventListener("click", () => {
  const voterId = prompt("Enter your voter ID:");
  if (!voterId || voterId.trim() === "") {
    alert("Voter ID cannot be empty.");
    return;
  }
  const result = vote("Uganda", voterId);
  document.getElementById("UgandaVotes").textContent =
    `Uganda: ${poll.get("Uganda").size} votes`;
  alert(result);
  // alert(results);
});
displayResultsButton.addEventListener("click", () => {
  const hasVotes = [...poll.values()].some((voters) => voters.size > 0);

  if (hasVotes) {
    alert(displayResults());
  } else {
    alert("No votes have been cast yet.");
  }
});
// console.log(poll);
// console.log(poll.clear());
// console.log(poll);
