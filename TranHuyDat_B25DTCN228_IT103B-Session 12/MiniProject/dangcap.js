let students = [
  {
    id: "S1",
    name: "Nguyen Van A",
    age: 20,
    gpa: 8.5,
    status: "active",
    createdAt: Date.now(),
    updatedAt: null,
    deletedAt: null,
  },
  {
    id: "S2",
    name: "Tran Thi B",
    age: 22,
    gpa: 2.5,
    status: "inactive",
    createdAt: Date.now(),
    updatedAt: null,
    deletedAt: Date.now(),
  },
  {
    id: "S3",
    name: "Le Van C",
    age: 18,
    gpa: 9.2,
    status: "active",
    createdAt: Date.now(),
    updatedAt: null,
    deletedAt: null,
  },
];

const findStudent = (id) => {
  return students.findIndex((p) => p.id === id);
};

const createStudent = () => {
  let id = prompt("Nhập id");
  if (students.some((p) => p.id === id) === true) return alert("ID đã tồn tại");

  let name = prompt("Nhập tên sinh viên");
  if (!name || !name.trim()) return alert("Yêu cầu phải nhập tên sinh viên");

  let age = +prompt("Nhập tuổi");
  if (isNaN(age) || age < 16 || age > 60)
    return alert("Tên chỉ có thể lớn hơn 15 và nhỏ hơn 61");

  let gpa = +prompt("Nhập gpa vào");
  if (isNaN(gpa)) return alert("Nhập GPA sai ");

  let status = prompt("Nhập trạng thái inactive/active");
  let createdAt = Date.now();

  newStudent = {
    id,
    name,
    age,
    gpa,
    status,
    createdAt,
    updatedAt: null,
    deleteAt: null,
  };

  students.push(newStudent);
  alert("Thêm thành công");
};

const updateStudent = () => {
  let id = +prompt("Nhập id của sinh viên");
  let index = findStudent(id);
  if (index === -1) return alert("Không tìm thấy ");
  else {
    students[index].name = prompt("Nhập tên mới");
    students[index].age = +prompt("Nhập tuổi mới");
    students[index].gpa = +prompt("Nhập GPA");
    students[index].status = prompt("Nhập status");
    students[index].status = Date.now();
    alert("Sủa thành công");
  }
};

const softDeleteStudent = () => {
  let id = +prompt("Nhập id của sinh viên");
  let index = findStudent(id);
  if (index === -1) return alert("Không tìm thấy ");

  if (confirm("Xác nhận soft delete?")) {
    result.student.status = "inactive";
    result.student.deletedAt = Date.now();
    result.student.updatedAt = Date.now();
  }
};

const restoreStudent = () => {
  let id = +prompt("Nhập id của sinh viên");
  let index = findStudent(id);
  if (index === -1) return alert("Không tìm thấy ");

  result.student.status = "active";
  result.student.deletedAt = null;
  result.student.updatedAt = Date.now();

  alert("Đã restore");
};

function viewStudents() {
  let data = [...students];

  let keyword = prompt("Search theo tên (Enter để bỏ qua)");
  if (keyword) {
    data = data.filter((s) =>
      s.name.toLowerCase().includes(keyword.toLowerCase()),
    );
  }

  let status = prompt("Filter status (active/inactive, Enter bỏ qua)");
  if (status) {
    data = data.filter((s) => s.status === status);
  }

  let sort = prompt("Sort GPA (asc/desc, Enter bỏ qua)");
  if (sort === "asc") {
    data.sort((a, b) => a.gpa - b.gpa);
  }
  if (sort === "desc") {
    data.sort((a, b) => b.gpa - a.gpa);
  }

  const pageSize = 5;
  const total = data.length;
  const totalPages = Math.ceil(total / pageSize);

  if (total === 0) {
    console.log("Không có dữ liệu");
    return;
  }

  let page = Number(prompt(`Chọn trang (1 - ${totalPages})`));
  if (isNaN(page) || page < 1 || page > totalPages) {
    alert("Trang không hợp lệ");
    return;
  }

  let start = (page - 1) * pageSize;
  let end = start + pageSize;

  console.table(data.slice(start, end));

  console.log(`Trang ${page}/${totalPages}`);
  console.log(`Tổng bản ghi: ${total}`);
}

let choice;

do {
  choice = prompt(`
==== STUDENT MANAGER ADVANCED ====
1.Create Student
2.Update Student
3.Soft Delete Student
4.Restore Student
5.View Students
6.Analytics Dashboard
0.Exit
`);

  switch (+choice) {
    case 1:
      createStudent();
      break;
    case 2:
      updateStudent();
      break;
    case 3:
      softDeleteStudent();
      break;
    case 4:
      restoreStudent();
      break;
    case 5:
      viewStudents();
      break;
    case 0:
      alert("Tạm biệt");
      break;
    default:
      alert("Chọn sai");
  }
} while (choice != 0);
