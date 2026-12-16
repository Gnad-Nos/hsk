// Đặt giao diện sáng hay tối trước khi trang hiện ra, để không bị nháy. Nút đổi nằm trong app.js.
try { document.documentElement.dataset.theme = localStorage.getItem("hsk:theme") === "dark" ? "dark" : "light"; } catch { /* chế độ riêng tư: dùng giao diện sáng */ }
