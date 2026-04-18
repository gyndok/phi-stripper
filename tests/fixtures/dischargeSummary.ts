export const dischargeSummary = {
  text: `Discharge Summary
Patient: Jane Doe (MRN: 98765432)
Admitted 1/10/2024, discharged 1/15/2024.
Follow-up with Dr. Alan Park at 713-555-9999.
Website: https://hospital.example.org/chart?id=555
`,
  knownPHI: [
    "Jane Doe",
    "Alan Park",
    "98765432",
    "1/10/2024",
    "1/15/2024",
    "713-555-9999",
    "https://hospital.example.org/chart?id=555",
  ],
};
