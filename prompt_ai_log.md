prompt 1:
Tại sao người ta không dùng vòng lặp for/while thông thường để duyệt qua một cấu trúc cây (tree structure) mà không biết trước nó sâu bao nhiêu tầng? Giải pháp thay thế là gì?
prompt 2:
function scanVirusRecursive(node) {
    let infectedFiles = [];
    for (const item of node.children) {
        if (item.type === "file" && item.name.includes === (".exe")) {
            infectedFiles.push(item.name);
        } else if (item.type === "folder" && item.children) {
            let deepFiles = scanVirusRecursive(item);
            infectedFiles = infectedFiles.concat(deepFiles);
        }
    }
    return infectedFiles;
}
Hiện tại khi chạy file Danh sách virus tìm được trả về [].Lỗi của tôi là gì?
prompt 3:
Hãy sinh cho tôi một mảng JSON mô phỏng hệ thống thư mục lồng nhau sâu đúng 50 tầng, với các file virus rải rác ngẫu nhiên để tôi test hàm đệ quy của mình.