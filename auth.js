// Firebase Authentication подключается на этапе 2.
// Не храните пароли самостоятельно и не вставляйте секретные ключи в frontend.
export function authNotConfigured(){ throw new Error("Firebase Authentication ещё не настроен."); }
