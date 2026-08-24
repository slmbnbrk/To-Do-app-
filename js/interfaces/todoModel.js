/**
 * js/interfaces/todoModel.js
 * ---------------------------------------------------------------
 * jQuery / vanilla JS projelerinde TypeScript "interface" kavramının
 * karşılığı olarak JSDoc @typedef kullanılır. Bu dosya uygulamanın
 * veri modelini (Todo) ve bu modelle ilgili yardımcı fonksiyonları
 * tanımlar.
 * ---------------------------------------------------------------
 */

/**
 * @typedef {Object} Todo
 * @property {string} id - Benzersiz görev kimliği
 * @property {string} text - Görev metni
 * @property {boolean} completed - Tamamlanma durumu
 * @property {number} createdAt - Oluşturulma zamanı (epoch ms)
 */

/** LocalStorage içinde görevlerin saklanacağı anahtar */
const TODO_STORAGE_KEY = "todos";

/**
 * Yeni bir Todo nesnesi oluşturur.
 * @param {string} text
 * @returns {Todo}
 */
function createTodo(text) {
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    text: text.trim(),
    completed: false,
    createdAt: Date.now(),
  };
}
