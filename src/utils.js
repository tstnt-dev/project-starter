export function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

export function slugify(str) {
  return str.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
}

export function randomId(len = 8) {
  return Math.random().toString(36).substring(2, 2 + len);
}

export function formatDate(date = new Date()) {
  return date.toISOString().split("T")[0];
}

export function chunk(arr, size) {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
}

export function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function pick(obj, keys) {
  return Object.fromEntries(keys.filter((k) => k in obj).map((k) => [k, obj[k]]));
}
