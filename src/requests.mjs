// Fictional records only. No real case notes, residents or identifiers.
export const requests = [
  { id: "R-01", title: "Broken streetlight", status: "OPEN" },
  { id: "R-02", title: "Park sign repair", status: "CLOSED" },
  { id: "R-03", title: "Blocked drain", status: "OPEN" },
];

export function listRequests(rows, status) {
  if (status === undefined) return rows.slice();
  if (status !== "OPEN") {
    throw new RangeError(`Unsupported status filter: ${status}. Expected OPEN or no filter.`);
  }
  return rows.filter(row => row.status === status);
}
