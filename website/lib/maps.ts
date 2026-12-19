/** The admin's own map link, or a search for the address. */
export const directionsUrl = (branch: { address: string; mapUrl: string }) =>
  branch.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`;
