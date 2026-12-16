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
console.log(addOption("Turkey"));
console.log(addOption("Morocco"));
console.log(addOption("Spain"));
console.log(vote("Turkey", "v1"));
console.log(vote("Turkey", "vi2"));
console.log(vote("Morocco", "vil1"));

const displayResults = () => {
  const resultLines = ["Poll Results:"];

  for (const [option, voters] of poll) {
    resultLines.push(`${option}: ${voters.size} votes`);
  }

  return resultLines.join("\n");
};
