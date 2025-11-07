# Ionic Super App Workspace

Mono-repo chứa Ionic “Super App” và hai mini app độc lập (miniapp, miniapp2). Super App đóng vai trò shell liệt kê các mini app và mở chúng trong tab mới.

## Cấu trúc

| Folder      | Mô tả                                                  |
|-------------|--------------------------------------------------------|
| `superapp/` | Ionic shell hiển thị danh sách mini app.               |
| `miniapp/`  | Mini App 1 – trang Ionic cơ bản.                       |
| `miniapp2/` | Mini App 2 – trang Ionic cơ bản thứ hai.               |

## Yêu cầu

- Node.js ≥ 18, npm.
- Angular CLI (`npm install -g @angular/cli`), Ionic CLI tùy chọn.
- Tooling Capacitor nếu build native.

## Cài đặt

```powershell
cd superapp   ; npm install
cd ..\miniapp ; npm install
cd ..\miniapp2; npm install
Chạy dev server
powershell

# Super App
cd superapp
npm start             # http://localhost:4200

# Mini App 1
cd ..\miniapp
npm start -- --port 8101

# Mini App 2
cd ..\miniapp2
npm start -- --port 8102
Các URL của mini app được cấu hình trong superapp/src/app/home/home.page.ts; chỉnh lại nếu đổi port/host.
