/**
 * js/components/todoList.js
 * ---------------------------------------------------------------
 * Görev listesinin ve tek bir görev satırının HTML olarak
 * üretilmesinden sorumlu "component" katmanı. Veri okuma/yazma
 * veya olay bağlama işleri burada YAPILMAZ — sadece render eder.
 * ---------------------------------------------------------------
 */

/**
 * Basit HTML escape — kullanıcı girdisini güvenli şekilde yazdırmak için.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return $("<div>").text(str).html();
}

/**
 * Tek bir görev öğesi için HTML üretir.
 * @param {Todo} todo
 * @returns {string}
 */
function renderTodoItem(todo) {
  const completedClass = todo.completed ? "todo-item--completed" : "";
  const checkedAttr = todo.completed ? "checked" : "";
  const safeText = escapeHtml(todo.text);

  return `
    <li class="todo-item ${completedClass}" data-id="${todo.id}">
      <label class="todo-item__check">
        <input type="checkbox" class="todo-item__checkbox" ${checkedAttr} aria-label="Tamamlandı olarak işaretle" />
        <span class="todo-item__checkmark"></span>
      </label>

      <span class="todo-item__divider" aria-hidden="true"></span>

      <span class="todo-item__text">${safeText}</span>
      <input type="text" class="todo-item__edit-input" value="${safeText}" aria-label="Görevi düzenle" />

      <div class="todo-item__actions">
        <button type="button" class="icon-btn icon-btn--edit" title="Düzenle" aria-label="Düzenle">✎</button>
        <button type="button" class="icon-btn icon-btn--save" title="Kaydet" aria-label="Kaydet">✓</button>
        <button type="button" class="icon-btn icon-btn--delete" title="Sil" aria-label="Sil">✕</button>
      </div>
    </li>
  `;
}

/**
 * Verilen görev dizisini #todo-list içine render eder.
 * Dizi boşsa boş durum mesajını gösterir.
 * @param {Todo[]} todos
 */
function renderTodoList(todos) {
  const $list = $("#todo-list");
  $list.empty();

  if (todos.length === 0) {
    $("#empty-state").show();
    return;
  }

  $("#empty-state").hide();
  todos.forEach((todo) => {
    $list.append(renderTodoItem(todo));
  });
}
