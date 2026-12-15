// Danh sách cấp HSK. Cấp chưa có bài sẽ hiện "Sắp có" trên trang chủ.
//
// Thêm HSK 2:
//   1. Tạo thư mục hsk2/ có lessons.js và exercises.js theo mẫu trong hsk1/
//   2. import ở dưới rồi đổi level(2) thành level(2, LESSONS_2, EXERCISES_2)
//   3. Chạy: node --test   (báo ngay nếu bài tập nào thiếu đáp án)
import { LESSONS as LESSONS_1 } from "./hsk1/lessons.js";
import { EXERCISES as EXERCISES_1 } from "./hsk1/exercises.js";

const level = (n, lessons = [], exercises = {}) => ({
  id: `hsk${n}`, n, lessons: lessons.map(L => ({ ...L, exercises: exercises[L.id] ?? [] })),
});

export const LEVELS = [
  level(1, LESSONS_1, EXERCISES_1),
  level(2),
  level(3),
];
