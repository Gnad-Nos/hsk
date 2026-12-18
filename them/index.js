// Luyện thêm: phần riêng, không thuộc cấp HSK nào, ai cũng dùng được. Địa chỉ #luyen-them/<mục>/<bài>.
// Mỗi bài có phần học (tùy mục: points, radicals, lines) và exercises cùng khuôn với hsk1/exercises.js.
// Điểm lưu ở khóa hskx:<mục>:<bài>:<số thứ tự bài tập>, nên bài tập mới luôn thêm vào CUỐI danh sách.
import { ORDER } from "./sapxep.js";
import { GRAMMAR } from "./nguphap.js";
import { CHARS } from "./chuhan.js";
import { TALK } from "./noi.js";

export const TRACKS = [
  { id: "sap-xep", name: "Sắp xếp câu", desc: "Xếp các cụm từ thành câu đúng, từ HSK 1 đến HSK 6.", units: ORDER },
  { id: "ngu-phap", name: "Ngữ pháp", desc: "Các điểm ngữ pháp HSK 1 đến 3, có ví dụ và bài chọn từ.", units: GRAMMAR },
  { id: "chu-han", name: "Chữ Hán qua bộ thủ", desc: "Nhớ chữ bằng bộ thủ, âm Hán Việt và mẹo ghép nghĩa.", units: CHARS },
  { id: "luyen-noi", name: "Luyện nói", desc: "Hội thoại theo chủ đề: nghe, nói theo và tự kiểm tra.", units: TALK },
];
