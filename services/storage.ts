export const getStorage = <T,>(key: string, initialValue: T): T => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : initialValue;
};

export const setStorage = <T,>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};