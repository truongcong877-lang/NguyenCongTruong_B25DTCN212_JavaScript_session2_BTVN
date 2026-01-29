// sự khác nhau giữa 2 toán tử so sánh: == và ===
// toán tử == sẽ so sánh tương đối: chỉ so sánh giá trị, không quan tâm đến kiểu dữ liệu (không nên dùng)
// toán tử === sẽ so sánh tuyệt đối: so sánh giá trị và kiểu dữ liệu của 1 biến (nên dùng)
const variable_1 = 10;
const variable_2 = "10";

console.log("SỰ khác nhau khi dùng ==: ", variable_1 == variable_2);
console.log("SỰ khác nhau khi dùng ===: ", variable_1 === variable_2);

// sự khác nhau giữ toán tử so sánh: != và !==
console.log("Khác nhau với toán tử !=: ", variable_1 != variable_2); //false
// logic kiểu tra !=
// 1. so sánh giá của 2 biến (không quan tâm kiểu dữ liệu) => lúc này kết quả true
// 2. phủ định lại kết quả trên => false

console.log("Khác nhau với toán tử !==: ", variable_1 !== variable_2); //false
// logic kiểm tra !==
// 1. so sánh giá trị và kiểu dữ liệu của 2 biến => lúc này là false
// 2. phủ đingj kết quả trên: !false => true

// toán tử logic (&& - and và || - or)
// 1. toán tử and: logic sử lý: duyệt từ trái qua phải, nếu khối bên trái đúng thì tiếp tục duyệt, duyệt đến lúc nào kết thúc thì trả về khối cuối cùng
const statement_1 = 5 > 2 && 10 > 5 && 0 && 10 && 5;
console.log("Result 1: ", statement_1);

// 2. toán tử or: logic: duyệt từ trái qua phải, nếu chỉ cân 1 điều kiện đúng thì sẽ lấy chính khối đó
const statement_2 = null || undefined || NaN || "" || 0;
console.log("Result 2: ", statement_2);

// Câu lệnh rẽ nhánh
// 1. nếu có 1 điều kiện
const myAge = 18;
if (myAge >= 18) {
    console.log("ĐỦ tuổi thi lái xe!");
    
}

// 2. nếu có 2 điều kiện
if (myAge >= 18) {
    console.log("ĐỦ tuổi thi lái xe!");
}else{
    console.log("Chưa đủ tuổi lái xe!");
}

// 3. nếu có 2 điều kiện trở lên và điều kiện phải nawmf trong khoảng
// if ()) {
    
// }else if{

// }else{}

// 4. sử dụng switch - case
// thường được sử dụng trong trường hợp bộ điều kiện là phếp so sánh 1 biến với 1 tập hợp các giá trị
const day = "3";
switch (day) {
    case 2:
        console.log("Thứ 2");
        break;
    case 3:
        console.log("Thứ 3");
        break;
    case 4:
        console.log("Thứ 4");
        break;
    case 5:
        console.log("Thứ 5");
        break;
    case 6:
        console.log("Thứ 6");
        break;
    case 7:
        console.log("Thứ 7");
        break;
    case 8:
        console.log("Chủ nhật");
        break;
    default:
        console.log("Giá trị nhập vào không hợp lệ!");
        
        break;
}

// in ra tên quyển: cho các quyền sau: admin (quản trị viên), user(người dùng), customer(khách hàng), employee(nhân viên)
const role = prompt("Nhập quyền hạn của bạn");
switch (role) {
    case "admin":
        console.log("Chức vụ: Quẩn trị viên");
        break;

    case "user":
        console.log("Chức vụ: Người dùng");
        break;

    case "customer":
        console.log("Chức vụ: Khách hàng");
        break;

    case "employee":
        console.log("Chức vụ: Nhân viên");
        break;

    default:
        console.log("Không hợp lệ");
        
        break;
}

