// Utility functions for consistent date formatting between server and client
export function formatDate(dateString: string): string {
  const date = new Date(dateString);

  // Use a consistent format to avoid hydration mismatches
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');

  return `${month}/${day}/${year}`;
}

export function formatCurrency(amount: number): string {
  // Use a consistent format to avoid locale-based hydration mismatches
  return `$${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

export function calculateDaysAgo(dateString: string): number {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}