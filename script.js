// Khởi tạo dữ liệu mẫu
let books = JSON.parse(localStorage.getItem("library_books")) || [
  {
    id: 101,
    name: "Đắc Nhân Tâm",
    author: "Dale Carnegie",
    category: "Kỹ năng",
    quantity: 5,
    status: "Sẵn có",
  },
  {
    id: 102,
    name: "Lược Sử Thời Gian",
    author: "Stephen Hawking",
    category: "Khoa học",
    quantity: 2,
    status: "Sẵn có",
  },
];

let editFlag = 0; // 0: Thêm mới, khác 0: Đang sửa (lưu ID)

function render() {
  let html = "";
  books.forEach((book) => {
    html += `
            <tr>
              <td>${book.id}</td>
              <td><strong>${book.name}</strong></td>
              <td>${book.author}</td>
              <td>${book.category}</td>
              <td>${book.quantity}</td>
              <td><span class="${book.status === "Sẵn có" ? "status-available" : "status-borrowed"}">${book.status}</span></td>
              <td class="actions">
                <button class="edit-btn" onclick="prepareUpdate(${book.id})">Sửa</button>
                <button class="delete-btn" onclick="deleteBook(${book.id})">Xoá</button>
              </td>
            </tr>`;
  });
  document.getElementById("book-list").innerHTML = html;
  localStorage.setItem("library_books", JSON.stringify(books));
}

// Lần chạy đầu tiên
render();
