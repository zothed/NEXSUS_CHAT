// Важно: E2EE не реализовано и не заявляется как включённое.
// Нужны проверенная реализация Signal Protocol, аудит и тестирование управления ключами.
export const securityStatus = Object.freeze({ e2ee: false, firebaseRules: "template-only" });
