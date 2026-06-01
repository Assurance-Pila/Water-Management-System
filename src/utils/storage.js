export function setItem(key, value) {
  localStorage.setItem(key, value);
  try {
    window.dispatchEvent(new CustomEvent('camflow-localstorage', { detail: { key, newValue: value } }));
  } catch (e) {}
}

export function removeItem(key) {
  localStorage.removeItem(key);
  try {
    window.dispatchEvent(new CustomEvent('camflow-localstorage', { detail: { key } }));
  } catch (e) {}
}

export function getItem(key) {
  return localStorage.getItem(key);
}

export default { setItem, removeItem, getItem };
