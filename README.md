# 📹 AkylRTC Video Interview — Платформа для видеособеседований 1-на-1

Desktop (Electron + NSIS) и Web приложение для проведения технических видеособеседований 1 на 1 в реальном времени с использованием **WebRTC**, сигнального сервера на **WebSocket**, сборкой установщика для Windows (**NSIS**) и публикацией в **GitHub Releases**.

- **Название приложения:** `AkylRTC Video Interview`
- **Автор:** Акылбек Асанбеков (`Akylbek Asanbekov`) — `farhatovichakylbek@gmail.com`
- **GitHub Releases (Windows NSIS Installer):** [https://github.com/akylbek0k/dz11/releases](https://github.com/akylbek0k/dz11/releases)
- **Web-версия (GitHub Pages):** [https://akylbek0k.github.io/dz11/](https://akylbek0k.github.io/dz11/)
- **Signaling WebSocket Server:** `wss://inai-col3.fishrungames.com/signaling/`
- **STUN Сервер:** `stun:stun.l.google.com:19302`

---

## 🚀 Возможности и Особенности

### 1. Десктопное приложение (Electron + NSIS)
- Нативное окно для Windows с собственной иконкой приложения (`AkylRTC`) и корректными метаданными издателя (`Akylbek Asanbekov`).
- Автоматическое разрешение доступа к камере, микрофону и захвату экрана (`desktopCapturer` + `setDisplayMediaRequestHandler`).
- Встроенное меню приложения (`Файл`, `Вид`, `Справка`) и диалог «О программе» с информацией о проекте и авторе.
- Полноценный Windows-установщик, собранный через **NSIS** (`electron-builder`) с выбором пути установки, созданием ярлыков на Рабочем столе и в меню «Пуск».

### 2. Видеосвязь WebRTC в реальном времени (P2P)
- **Direct P2P Streaming:** аудио и видео передаются напрямую между собеседниками с минимальной задержкой.
- **Интерактивные элементы управления медиа:**
  - 🎤 Включение / отключение микрофона (`audioTrack.enabled = !enabled`).
  - 📷 Включение / отключение камеры (`videoTrack.enabled = !enabled`).
  - 🖥️ **Демонстрация экрана (Screen Sharing)**: замена видеотрека на экран собеседника в 1 клик.
  - 🔀 **Переключение режимов отображения**:
    - **Картинка в картинке (PiP)**: собеседник на весь экран, ваше видео в плавающем окне в углу.
    - **Раздельный вид 50/50**: два равных окна рядом (Split View).
  - ⏱️ **Таймер собеседования**: автоматический отсчет продолжительности активного звонка.

### 3. Сигнальный протокол (`wss://inai-col3.fishrungames.com/signaling/`)
- При подключении участник отправляет `{ type: 'ready' }`.
- Сервер гарантирует одновременное подключение максимум двоих участников (при подключении третьего первый выбивается).
- Обмен SDP **Offer**, **Answer** и **ICE Candidates** для установки P2P-соединения через STUN.
- Обработка отключения `{ type: 'peer-left' }`.

### 4. Инструменты для собеседования (Interview Toolkit)
- 📝 **Онлайн-редактор кода / заметок** с синхронизацией в реальном времени через WebRTC DataChannel и WebSocket и готовыми шаблонами задач.
- 💬 **Встроенный чат звонка**.
- ℹ️ **WebRTC Диагностика** состояния соединения и signaling.
- 🪟 **Кнопка «Тест во 2-м окне»** (или `Ctrl+N` в Electron) для мгновенной проверки звонка между двумя окнами.

---

## 🛠 Стек технологий

- **Electron 45** + **electron-builder (NSIS)**
- **React 18** + **TypeScript**
- **WebRTC API** (`RTCPeerConnection`, `MediaStream`, `RTCDataChannel`, `getDisplayMedia`)
- **Native WebSocket API** (Signaling)
- **Vite** (сборщик с относительными путями `base: './'`)
- **GitHub Actions** (автоматический деплой Web-версии на GitHub Pages)

---

## 💻 Локальный запуск и сборка установщика

1. Склонируйте репозиторий:
   ```bash
   git clone https://github.com/akylbek0k/dz11.git
   cd dz11
   ```

2. Установите зависимости:
   ```bash
   npm install
   ```

3. Запуск Web dev-сервера:
   ```bash
   npm run dev
   ```

4. Запуск Desktop-версии (Electron):
   ```bash
   npm run electron:start
   ```

5. Сборка Windows-установщика **NSIS** (`.exe` будет создан в папке `release/`):
   ```bash
   npm run dist
   ```
