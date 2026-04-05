export const fmt = (n) =>
  "₹" + n.toLocaleString("en-IN");

export const fmtK = (n) =>
  n >= 100000
    ? `₹${(n / 100000).toFixed(1)}L`
    : n >= 1000
    ? `₹${(n / 1000).toFixed(0)}K`
    : `₹${n}`;

export const mkKey = (d) => d.slice(0, 7);

export const mkLabel = (k) => {
  const [y, m] = k.split("-");
  return new Date(+y, +m - 1).toLocaleString("default", { month: "short" });
};
