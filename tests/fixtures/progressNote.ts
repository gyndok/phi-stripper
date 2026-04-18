export const progressNote = {
  text: `Progress Note
Patient: John Smith
MRN: 1234567
DOB: 2/14/1978
Seen on 3/15/2024 at Memorial Hospital in Houston, TX 77056.
Called Jane Doe at 281-555-1212.
Email: jsmith@example.com
SSN: 123-45-6789
Lives at 123 Main Street.
Assessment: stable post-op day 2.
`,
  knownPHI: [
    "John Smith",
    "Jane Doe",
    "1234567",
    "2/14/1978",
    "3/15/2024",
    "281-555-1212",
    "jsmith@example.com",
    "123-45-6789",
    "123 Main Street",
    "77056",
  ],
};
