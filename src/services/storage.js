/**
 * Безпечна робота з localStorage: у приватному режимі або при переповненні
 * сховища браузер кидає винятки, і сайт не повинен через це ламатися.
 */
export function readJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn(`Не вдалося прочитати «${key}» з localStorage`, error);
    return fallback;
  }
}

export function writeJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`Не вдалося зберегти «${key}» у localStorage`, error);
    return false;
  }
}
