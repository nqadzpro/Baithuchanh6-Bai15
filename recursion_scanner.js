/**
 * CÔNG CỤ QUÉT VIRUS - CLOUDBUG (LEGACY CODE)
 * Nhiệm vụ: Tìm tất cả các file có đuôi .exe (virus) trong hệ thống
 */

const fileSystem = {
    name: "C:",
    type: "folder",
    children: [
        { name: "document.pdf", type: "file" },
        { 
            name: "System", type: "folder", children: [
                { name: "config.json", type: "file" },
                { 
                    name: "HiddenFolder", type: "folder", children: [
                        { name: "safe_file.txt", type: "file" },
                        { name: "virus1.exe", type: "file" }, // Tầng 3: Code cũ tìm được
                        {
                            name: "DeepFolder", type: "folder", children: [
                                { name: "virus_nguy_hiem.exe", type: "file" } // Tầng 4: Code cũ BÓ TAY!
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};
const deepFileSystem = {
    name: "Root",
    type: "folder",
    children: []
};

let current = deepFileSystem;

// Tạo 50 tầng folder lồng nhau
for (let level = 1; level <= 50; level++) {

    const nextFolder = {
        name: `Folder_Level_${level}`,
        type: "folder",
        children: []
    };

    // Thêm file thường
    nextFolder.children.push({
        name: `document_${level}.txt`,
        type: "file"
    });

    // Random virus ở vài tầng
    if (Math.random() > 0.7) {
        nextFolder.children.push({
            name: `virus_level_${level}.exe`,
            type: "file"
        });
    }

    // Gắn folder tiếp theo vào folder hiện tại
    current.children.push(nextFolder);

    // Đi sâu xuống tầng mới
    current = nextFolder;
}

// Thêm 1 virus cực sâu ở tầng cuối
current.children.push({
    name: "ultimate_deep_virus.exe",
    type: "file"
});

console.log(JSON.stringify(deepFileSystem, null, 2));

// LỖI LOGIC: Hard-code số lượng vòng lặp, không thể mở rộng.
function scanVirusRecursive(node) {
    let infectedFiles = [];
    for (const item of node.children) {
        if (item.type === "file" && item.name.includes(".exe")) {
            infectedFiles.push(item.name);
        } else if (item.type === "folder" && item.children) {
            let deepFiles = scanVirusRecursive(item);
            infectedFiles = infectedFiles.concat(deepFiles);
        }
    }
    return infectedFiles;
}
// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
console.log(scanVirusRecursive(deepFileSystem));
//[
//  'virus_level_2.exe',
//  'virus_level_6.exe',
//  'virus_level_14.exe',
//  'virus_level_17.exe',
//  'virus_level_19.exe',
//  'virus_level_22.exe',
// 'virus_level_27.exe',
//  'virus_level_32.exe',
//  'virus_level_37.exe',
//  'virus_level_38.exe',
//  'virus_level_39.exe',
// 'virus_level_43.exe',
//  'virus_level_44.exe',
//  'ultimate_deep_virus.exe'
//]
