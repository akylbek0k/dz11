import React, { useState } from 'react';
import { useWebRTC } from '../context/WebRTCContext';
import { IconCopy, IconCheck, IconExternal, IconVideo, IconInfo, IconClose } from './Icons';

export const Header: React.FC = () => {
  const { callStatus, signalingStatus, callDuration } = useWebRTC();
  const [copied, setCopied] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  // Format timer HH:MM:SS
  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [
      hrs > 0 ? hrs.toString().padStart(2, '0') : null,
      mins.toString().padStart(2, '0'),
      secs.toString().padStart(2, '0'),
    ]
      .filter(Boolean)
      .join(':');
  };

  const getStatusBadge = () => {
    if (callStatus === 'connected') {
      return {
        label: `Звонок активен (${formatTime(callDuration)})`,
        className: 'badge-connected',
      };
    }
    if (callStatus === 'negotiating') {
      return { label: 'Установка связи WebRTC...', className: 'badge-negotiating' };
    }
    if (callStatus === 'waiting' && signalingStatus === 'connected') {
      return { label: 'Ожидание собеседника...', className: 'badge-waiting' };
    }
    if (signalingStatus === 'connecting') {
      return { label: 'Подключение к signaling...', className: 'badge-connecting' };
    }
    if (signalingStatus === 'error' || callStatus === 'error') {
      return { label: 'Ошибка связи', className: 'badge-error' };
    }
    return { label: 'Не в звонке', className: 'badge-idle' };
  };

  const badge = getStatusBadge();

  const handleCopyLink = () => {
    const isFile = window.location.protocol === 'file:';
    const linkToCopy = isFile ? 'https://akylbek0k.github.io/dz11/' : window.location.href;
    navigator.clipboard.writeText(linkToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenSecondWindow = () => {
    window.open(
      window.location.href,
      '_blank',
      'width=800,height=600,menubar=no,status=no,toolbar=no'
    );
  };

  const handleAboutClick = () => {
    // If running in Electron, we can also use native dialog or show modal
    const electronAPI = (window as unknown as { electronAPI?: { showAbout: () => void } }).electronAPI;
    if (electronAPI?.showAbout) {
      electronAPI.showAbout();
    } else {
      setShowAbout(true);
    }
  };

  return (
    <>
      <header className="interview-header">
        <div className="header-left">
          <div className="header-logo" title="AkylRTC App">
            <IconVideo size={22} />
          </div>
          <div>
            <h1 className="header-title">AkylRTC Video Interview</h1>
            <span className="header-subtitle">
              Автор: <strong>Акылбек Асанбеков</strong> • WebRTC P2P
            </span>
          </div>
          <div className={`status-pill ${badge.className}`}>
            <span className="status-dot" />
            <span className="status-text">{badge.label}</span>
          </div>
        </div>

        <div className="header-right">
          <button
            className="header-action-btn"
            onClick={handleAboutClick}
            title="О программе и авторе"
          >
            <IconInfo size={16} />
            <span>О программе</span>
          </button>

          <button
            className="header-action-btn"
            onClick={handleOpenSecondWindow}
            title="Открыть второе окно для проверки звонка самому себе"
          >
            <IconExternal size={16} />
            <span>Тест во 2-м окне</span>
          </button>

          <button
            className="header-action-btn btn-secondary"
            onClick={handleCopyLink}
            title="Скопировать ссылку на веб-версию или комнату"
          >
            {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
            <span>{copied ? 'Скопировано!' : 'Копировать ссылку'}</span>
          </button>
        </div>
      </header>

      {/* About Modal */}
      {showAbout && (
        <div className="modal-backdrop" onClick={() => setShowAbout(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <IconVideo size={24} color="#38bdf8" />
                <h3>AkylRTC Video Interview</h3>
              </div>
              <button className="modal-close-btn" onClick={() => setShowAbout(false)}>
                <IconClose size={18} />
              </button>
            </div>
            <div className="modal-body">
              <div className="about-badge">Версия 1.0.0 • Desktop (Electron / NSIS) & Web</div>
              <p>
                <strong>Назначение:</strong> Полнофункциональное приложение для проведения технических
                видеособеседований 1-на-1 в реальном времени.
              </p>
              <div className="about-info-list">
                <div className="about-row">
                  <span>Автор проекта:</span>
                  <strong>Акылбек Асанбеков (Akylbek Asanbekov)</strong>
                </div>
                <div className="about-row">
                  <span>Email:</span>
                  <span>farhatovichakylbek@gmail.com</span>
                </div>
                <div className="about-row">
                  <span>GitHub:</span>
                  <a href="https://github.com/akylbek0k" target="_blank" rel="noreferrer">
                    github.com/akylbek0k
                  </a>
                </div>
                <div className="about-row">
                  <span>Репозиторий:</span>
                  <a href="https://github.com/akylbek0k/dz11" target="_blank" rel="noreferrer">
                    github.com/akylbek0k/dz11
                  </a>
                </div>
                <div className="about-row">
                  <span>Стек:</span>
                  <span>Electron • NSIS • React 18 • TypeScript • WebRTC API • Vite</span>
                </div>
                <div className="about-row">
                  <span>Signaling Server:</span>
                  <code>wss://inai-col3.fishrungames.com/signaling/</code>
                </div>
              </div>
              <div className="about-features">
                <strong>Ключевые возможности:</strong>
                <ul>
                  <li>⚡ Прямая P2P видео- и аудиосвязь с низкой задержкой</li>
                  <li>🖥️ Демонстрация экрана в 1 клик для показа кода и слайдов</li>
                  <li>📝 Интерактивный онлайн-редактор кода с готовыми задачами</li>
                  <li>💬 Встроенный текстовый чат для обмена ссылками</li>
                  <li>🔀 Режимы отображения PiP (картинка в картинке) и Split (50/50)</li>
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-modal-primary" onClick={() => setShowAbout(false)}>
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
