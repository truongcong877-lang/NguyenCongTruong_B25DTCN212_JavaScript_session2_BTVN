// khai báo các biến cần thiết
let username = prompt("Nhập vào tên người dùng");
let role = prompt("Nhập vai trò của bạn");
let blance = Number(prompt("Nhập vào số dư tài khoản"));
let cardStatus = prompt("Trạng thái(true / false)");
let date = prompt("Số ngày quá hạn trả sách");
let roleMessage = "";
let resultBorrowBook = "";
let fineAmount = 0 ;
// kiểm tra quyền truy cập
switch (role) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        break;
        
    case "student":
        console.log("Chào sinh viên, bạn có thể mượn sách");
        roleMessage = "Chào sinh viên, bạn có thể mượn sách";
        // kiểm tra điều kiện của sách
        console.log("Bạn có thể mượn sách");
        resultBorrowBook ="Được phép mượn sách";
        if (username.trim() && blance > 0 && cardStatus) {
            console.log("ĐƯợc phép mượn sách");

            if (date <= 0) {
                console.log("Cảm ơn bạn đã trả đúng hạn");
            } else if(date >= 1 && date <= 5){
                console.log("Số tiền phạt là: ", date * 5000);
            }else if(date >= 6 && date <= 10){
                console.log("Số tiền phạt là: ", date * 10000);
            }else{
                console.log("Số tiền phạt là: ", 200000);
            }
        }else{
            // kiểm tra các trường hợp lỗi
            if (!username) {
                console.log("Yêu cầu bị từ chối. Lý do: Tên người dùng để trống");
            }else if (blance <= 0){
                console.log("Yêu cầu bị từ chối. Lý do: Số dư không đủ");
            }else{
                console.log("Yêu cầu bị từ chối. Lý do: thẻ không hoạt động");
            }
        }
            break;

    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;
    default:
        console.log("Lỗi: Vai trò không hợp lệ!");
        break;
}

console.log(`
       --- HỆ THỐNG MƯỢN TRẢ ---
           Người dùng: ${username.toLocaleUpperCase()}
           Quyền hạn: ${roleMessage}
           Kết quả mượn: ${resultBorrowBook}
           Tình trạng trả sách: Quá ${date} ngày
           Tiền phạt: ${fineAmount} VNĐ
    `);
