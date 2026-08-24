/**
 * js/app.js
 * ---------------------------------------------------------------
 * Uygulamanın ana giriş noktası. LocalStorage üzerinden CRUD
 * (Ekle / Listele / Güncelle / Sil) işlemlerini ve kullanıcı
 * etkileşimlerini yönetir.
 * ---------------------------------------------------------------
 */

/** @type {Todo[]} */
let todos = [];

/** @type {"all"|"active"|"completed"} */
let currentFilter = "all";

/* ---------------------- LocalStorage ---------------------- */

function loadTodos() {
  const raw = localStorage.getItem(TODO_STORAGE_KEY);
  todos = raw ? JSON.parse(raw) : [];
}

function saveTodos() {
  localStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(todos));
}

/* ------------------------- CRUD ---------------------------- */

/** EKLE */
function addTodo(text) {
  if (!text || !text.trim()) return;
  todos.push(createTodo(text));
  saveTodos();
  refresh();
}

/** GÜNCELLE (metin) */
function updateTodoText(id, newText) {
  if (!newText || !newText.trim()) return;
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;
  todo.text = newText.trim();
  saveTodos();
  refresh();
}

/** GÜNCELLE (tamamlandı durumu) */
function toggleTodoCompleted(id) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return;
  todo.completed = !todo.completed;
  saveTodos();
  refresh();
}

/** SİL */
function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
  refresh();
}

function clearCompleted() {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  refresh();
}

/* ----------------------- Filtreleme ------------------------- */

function getFilteredTodos() {
  if (currentFilter === "active") return todos.filter((t) => !t.completed);
  if (currentFilter === "completed") return todos.filter((t) => t.completed);
  return todos;
}

function updateCount() {
  const remaining = todos.filter((t) => !t.completed).length;
  $("#todo-count").text(`${todos.length} görev · ${remaining} aktif`);
}

/** LISTELE (render) */
function refresh() {
  renderTodoList(getFilteredTodos());
  updateCount();
}

/* ------------------- Olay bağlama (events) -------------------- */

$(function () {
  loadTodos();
  refresh();

  // EKLE
  $("#todo-form").on("submit", function (e) {
    e.preventDefault();
    const $input = $("#todo-input");
    addTodo($input.val());
    $input.val("").focus();
  });

  // GÜNCELLE — tamamlandı işaretle (dinamik elemanlar için delege edilmiş olay)
  $("#todo-list").on("change", ".todo-item__checkbox", function () {
    const id = String($(this).closest(".todo-item").data("id"));
    toggleTodoCompleted(id);
  });

  // SİL
  $("#todo-list").on("click", ".icon-btn--delete", function () {
    const id = String($(this).closest(".todo-item").data("id"));
    deleteTodo(id);
  });

  // Düzenleme moduna geç
  $("#todo-list").on("click", ".icon-btn--edit", function () {
    const $item = $(this).closest(".todo-item");
    $item.addClass("is-editing");
    $item.find(".todo-item__edit-input").focus().select();
  });

  // GÜNCELLE — düzenlemeyi kaydet
  $("#todo-list").on("click", ".icon-btn--save", function () {
    const $item = $(this).closest(".todo-item");
    const id = String($item.data("id"));
    const newText = $item.find(".todo-item__edit-input").val();
    updateTodoText(id, newText);
  });

  // Enter tuşu ile düzenlemeyi kaydet, Escape ile iptal
  $("#todo-list").on("keydown", ".todo-item__edit-input", function (e) {
    if (e.key === "Enter") {
      $(this).closest(".todo-item").find(".icon-btn--save").trigger("click");
    } else if (e.key === "Escape") {
      $(this).closest(".todo-item").removeClass("is-editing");
    }
  });

  // Filtre butonları
  $("#todo-filters").on("click", ".filter-btn", function () {
    $(".filter-btn").removeClass("is-active");
    $(this).addClass("is-active");
    currentFilter = $(this).data("filter");
    refresh();
  });

  // Tamamlananları temizle
  $("#clear-completed").on("click", clearCompleted);
});
