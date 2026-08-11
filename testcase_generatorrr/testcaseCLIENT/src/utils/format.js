export const formatDate = (value) =>
  value ? new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)) : "";

export const compactNumber = (value = 0) => new Intl.NumberFormat(undefined, { notation: "compact" }).format(value);
