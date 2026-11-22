"use strict";
const fs = require("fs");

const firstNames = [
  "Alex",
  "Jordan",
  "Taylor",
  "Casey",
  "Riley",
  "Morgan",
  "Jamie",
  "Avery",
  "Quinn",
  "Drew",
  "Sam",
  "Charlie",
  "Reese",
  "Parker",
  "Dakota",
  "John",
  "Cherrie",
  "Ben",
  "Julie",
];

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Rodriguez",
  "Martinez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Edison",
  "Monroe",
  "Ferguson",
  "Tompson",
];

const idEnabled = true;

const columns = [
  "Email",
  "First name",
  "Last name",
  "Account type",
  ...(idEnabled ? ["ID"] : []),
];
const account = ["Standard", "Premium"];

const entries = 100;

const directory = "output";
if (!fs.existsSync(directory)) {
  fs.mkdirSync(directory);
}

let rows = [];
rows.push(columns.join(","));

for (let i = 0; i < entries; i++) {
  // const fn = firstNames[i % firstNames.length];
  // const ln = lastNames[i % lastNames.length];

  // randomly select names instead of cycling like above
  const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
  const ln = lastNames[Math.floor(Math.random() * lastNames.length)];

  const accountType = account[i % account.length];

  const userId =
    accountType === account[0]
      ? `ST-${String(Math.floor(Math.random() * 999) + 1).padStart(2, String(Math.floor(Math.random() * 100)))}`
      : `PR-${String(Math.floor(Math.random() * 999) + 1).padStart(2, String(Math.floor(Math.random() * 100)))}`;

  const email = `${fn.toLowerCase()}.${ln.toLowerCase()}${i + 1}@example.com`;

  const row = [email, fn, ln, accountType];

  if (idEnabled) {
    row.push(userId);
  }

  rows.push(row.join(","));
}
console.log(rows.join("\n"));
fs.writeFileSync(`${directory}/users_${entries}.csv`, rows.join("\n"));

console.log(`users_${entries}.csv with ${entries} users created.`);
