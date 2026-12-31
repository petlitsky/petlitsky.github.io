// --- ПРОВЕРКА АВТОРИЗАЦИИ ---
if (localStorage.getItem('invite_auth') === 'true') {
  window.location.replace('../greeting.html');
}

// Полночь 1 января 2027 года (UTC+3 / Минск)
const UNLOCK_AT_MS = Date.parse('2027-01-01T00:00:00+03:00');

const INVITES = {
  "3b9f2107b03f4a5a883d65beec2ba2f97f82e7675e94488c553eb5b3f415842e": "4d076dd11a34e007fb12241cc86f1f23a59ac27e05eb339be39048649916816f",
  "02a7bb0800e8f5f081df92049d61c49e3d6bc438d798035653253cf14176f23d": "b7f951a445138ecabbebcf013f10a39504c4ea462f45e1c5c19064d62016d9a8",
  "4960bdb888fa12b548ebb2845fa5251d7dc5935033886858675e34a9a3b07819": "84a993b63d2ef50c08b27109c9da3bb0482bf449802c1ed1c28dd9732f764780",
  "166cec8c95c8a69d03b7dd05e12a69ee0df594e1c476cd8d1ce651c6b4a24e3e": "17c173d3d4e5d17d354e6959604e336abace004093620d564438e6a0b66be545",
  "15664e2a89792eb6f66da1646825463e1e7347691380819250d06335384a6752": "b670a7af2baff251318eb079747a9afc3ccff994836622ca8f6d02cd1411af90",
  "d5d3931b335d6b8a8bff6743514834332d6d8e7a3aa1df712c9eeea97c1a2a28": "aa090b5e9989390a507c1afbb0062410b95e9bba094e1ea0c33ea9dd17e6a333",
  "10a4037f8b328c42e632bd88aa18e9e6685086d2cd75f585b481f3a02f899d8c": "2ed349b31ac8fcc39660f056ff83e2f6e5e90d4c982d8029cb3865e71106a287",
  "c943011564332229c2500dcec3b9bc988db783db9d700a7a5e8904f86d5b5d8d": "1496ab344e6ab3f901d3ef4c9cf7761af3a92ef97dd94ee910c7bc851ba06118",
  "29c4cf2fffb85919159e2ff1d6f74b49fc832bad887f91d069c3b52d5f4f225e": "81ea7a766c9d04babe4176cad1c33bf24d1ed98868253bfdf5ea22ef926de1a0",
  "012786cf082980cdbf8563aff5dc71febd0f92eb6837fea83808d6c70825b5da": "70450a4c046f17d602fe61fb547b86f5da3d61c75ea816c89a3345f8b9247d8d"
};

const USER_PROFILES = [
  {
    name: 'Прохор',
    gender: 'm',
    usHash: '3b9f2107b03f4a5a883d65beec2ba2f97f82e7675e94488c553eb5b3f415842e',
    codeHash: '4d076dd11a34e007fb12241cc86f1f23a59ac27e05eb339be39048649916816f'
  },
  {
    name: 'Андрюша',
    gender: 'm',
    usHash: '02a7bb0800e8f5f081df92049d61c49e3d6bc438d798035653253cf14176f23d',
    codeHash: 'b7f951a445138ecabbebcf013f10a39504c4ea462f45e1c5c19064d62016d9a8'
  },
  {
    name: 'Саня',
    gender: 'm',
    usHash: '4960bdb888fa12b548ebb2845fa5251d7dc5935033886858675e34a9a3b07819',
    codeHash: '84a993b63d2ef50c08b27109c9da3bb0482bf449802c1ed1c28dd9732f764780'
  },
  {
    name: 'Денис',
    gender: 'm',
    usHash: '166cec8c95c8a69d03b7dd05e12a69ee0df594e1c476cd8d1ce651c6b4a24e3e',
    codeHash: '17c173d3d4e5d17d354e6959604e336abace004093620d564438e6a0b66be545'
  },
  {
    name: 'Ильюша',
    gender: 'm',
    usHash: '15664e2a89792eb6f66da1646825463e1e7347691380819250d06335384a6752',
    codeHash: 'b670a7af2baff251318eb079747a9afc3ccff994836622ca8f6d02cd1411af90'
  },
  {
    name: 'Никуша',
    gender: 'f',
    usHash: 'd5d3931b335d6b8a8bff6743514834332d6d8e7a3aa1df712c9eeea97c1a2a28',
    codeHash: 'aa090b5e9989390a507c1afbb0062410b95e9bba094e1ea0c33ea9dd17e6a333'
  },
  {
    name: 'Сава',
    gender: 'm',
    usHash: '10a4037f8b328c42e632bd88aa18e9e6685086d2cd75f585b481f3a02f899d8c',
    codeHash: '2ed349b31ac8fcc39660f056ff83e2f6e5e90d4c982d8029cb3865e71106a287'
  },
  {
    name: 'Сашенька',
    gender: 'f',
    usHash: 'c943011564332229c2500dcec3b9bc988db783db9d700a7a5e8904f86d5b5d8d',
    codeHash: '1496ab344e6ab3f901d3ef4c9cf7761af3a92ef97dd94ee910c7bc851ba06118'
  },
  {
    name: 'Димка',
    gender: 'm',
    usHash: '29c4cf2fffb85919159e2ff1d6f74b49fc832bad887f91d069c3b52d5f4f225e',
    codeHash: '81ea7a766c9d04babe4176cad1c33bf24d1ed98868253bfdf5ea22ef926de1a0'
  },
  {
    name: 'Никита',
    gender: 'm',
    usHash: '012786cf082980cdbf8563aff5dc71febd0f92eb6837fea83808d6c70825b5da',
    codeHash: '70450a4c046f17d602fe61fb547b86f5da3d61c75ea816c89a3345f8b9247d8d'
  }
];

// Хэши 2-го и 5-го пользователей (у них используется data.datetime, у остальных — data.dateTime)
const LOWERCASE_DATETIME_USERS = new Set([
  USER_PROFILES[0].usHash, // 2-й пользователь (Андрюша)
  USER_PROFILES[1].usHash, // 2-й пользователь (Андрюша)
  USER_PROFILES[2].usHash, // 2-й пользователь (Андрюша)
  USER_PROFILES[3].usHash, // 2-й пользователь (Андрюша)
  USER_PROFILES[4].usHash, // 2-й пользователь (Андрюша)
  USER_PROFILES[5].usHash,  // 5-й пользователь (Ильюша)
  USER_PROFILES[6].usHash, // 2-й пользователь (Андрюша)
  USER_PROFILES[7].usHash, // 2-й пользователь (Андрюша)
  USER_PROFILES[8].usHash, // 2-й пользователь (Андрюша)
]);

const TIME_ENDPOINTS = [
  {
    url: 'https://time.now/developer/api/timezone/Europe/Minsk',
    parse: (data, userHash) => {
      const raw = LOWERCASE_DATETIME_USERS.has(userHash) ? data.datetime : data.dateTime;
      return Date.parse(raw);
    }
  }
];

const SERVER_ERROR_TITLE = 'Сторонний сервер недоступен';
const SERVER_ERROR_TEXT = 'Не удалось получить точное время с внешнего сервера. Пожалуйста, обновите страницу или обратитесь к администратору.';

const INVITE_USER_HASH_KEY = 'invite_user_hash';
const INVITE_CODE_HASH_KEY = 'invite_code_hash';
const INVITE_USER_PROFILE_KEY = 'invite_user_profile';

const input = document.getElementById('code');
const inviteForm = document.getElementById('invite-form');
const countdownPanel = document.getElementById('countdown-panel');
const countdownTimer = document.getElementById('countdown-timer');
const message = document.getElementById('message');

const params = new URLSearchParams(window.location.search);
const rawUserParam = params.get('us');

let serverOffsetMs = 0;
let hasServerTime = false;
let urlUserHash = null;
let isInviteValid = false;
let isRedirecting = false;
let isChecking = false;

function getNowMs() {
  return Date.now() + serverOffsetMs;
}

function getActiveUserHash() {
  return urlUserHash || localStorage.getItem(INVITE_USER_HASH_KEY) || '';
}

// --- МОДАЛЬНОЕ ОКНО ПОВЕРХ ВСЕХ ОКОШЕК ---
function showServerErrorModal() {
  let overlay = document.getElementById('server-error-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'server-error-overlay';
    Object.assign(overlay.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '999999',
      backgroundColor: 'rgba(10, 12, 18, 0.78)',
      backdropFilter: 'blur(6px)',
      WebkitBackdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      boxSizing: 'border-box'
    });

    const modal = document.createElement('div');
    Object.assign(modal.style, {
      width: '100%',
      maxWidth: '380px',
      backgroundColor: '#181c26',
      color: '#ffffff',
      border: '1px solid rgba(255, 92, 92, 0.35)',
      borderRadius: '16px',
      padding: '24px 20px',
      boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
      textAlign: 'center',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    });

    const icon = document.createElement('div');
    icon.textContent = '⚠️';
    Object.assign(icon.style, {
      fontSize: '36px',
      marginBottom: '12px',
      lineHeight: '1'
    });

    const title = document.createElement('h3');
    title.textContent = SERVER_ERROR_TITLE;
    Object.assign(title.style, {
      margin: '0 0 10px 0',
      fontSize: '18px',
      fontWeight: '700',
      color: '#ff6b6b'
    });

    const desc = document.createElement('p');
    desc.textContent = SERVER_ERROR_TEXT;
    Object.assign(desc.style, {
      margin: '0 0 20px 0',
      fontSize: '14px',
      lineHeight: '1.5',
      color: '#cfd6e6'
    });

    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.textContent = 'Повторить попытку';
    Object.assign(retryBtn.style, {
      width: '100%',
      padding: '12px 16px',
      borderRadius: '10px',
      border: 'none',
      backgroundColor: '#ff5252',
      color: '#ffffff',
      fontSize: '14px',
      fontWeight: '600',
      cursor: 'pointer'
    });

    retryBtn.addEventListener('click', () => {
      window.location.reload();
    });

    modal.appendChild(icon);
    modal.appendChild(title);
    modal.appendChild(desc);
    modal.appendChild(retryBtn);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
  }
  overlay.style.display = 'flex';
}

function hideServerErrorModal() {
  const overlay = document.getElementById('server-error-overlay');
  if (overlay) {
    overlay.style.display = 'none';
  }
}

function renderServerError() {
  hasServerTime = false;
  if (countdownPanel) countdownPanel.hidden = false;
  if (inviteForm) inviteForm.hidden = true;
  if (countdownTimer) countdownTimer.textContent = '--:--:--';
  if (input) input.disabled = true;
  showMessage(`${SERVER_ERROR_TITLE}. Обратитесь к администратору.`, 'error');
  showServerErrorModal();
}

async function fetchWithTimeout(url, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { cache: 'no-store', signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function syncRealTime(userHashOverride) {
  const activeHash = (userHashOverride || getActiveUserHash()).toLowerCase();
  for (const endpoint of TIME_ENDPOINTS) {
    try {
      const data = await fetchWithTimeout(endpoint.url);
      const serverNowMs = endpoint.parse(data, activeHash);
      if (Number.isFinite(serverNowMs)) {
        serverOffsetMs = serverNowMs - Date.now();
        hasServerTime = true;
        hideServerErrorModal();
        return true;
      }
    } catch (_) {
      // Пробуем следующий источник
    }
  }
  hasServerTime = false;
  return false;
}

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

async function resolveUserHash() {
  if (!rawUserParam) {
    urlUserHash = null;
    isInviteValid = false;
    return null;
  }
  const normalized = rawUserParam.trim();
  if (!normalized) {
    urlUserHash = null;
    isInviteValid = false;
    return null;
  }
  const lower = normalized.toLowerCase();
  if (/^[0-9a-f]{64}$/.test(lower) && INVITES[lower]) {
    urlUserHash = lower;
  } else {
    urlUserHash = await sha256(normalized);
  }
  isInviteValid = Boolean(urlUserHash && INVITES[urlUserHash]);
  return urlUserHash;
}

function findProfileByHashes({ usHash, codeHash } = {}) {
  const normUs = typeof usHash === 'string' ? usHash.trim().toLowerCase() : '';
  const normCode = typeof codeHash === 'string' ? codeHash.trim().toLowerCase() : '';
  if (normUs) {
    const byUs = USER_PROFILES.find((p) => p.usHash === normUs);
    if (byUs) return byUs;
  }
  if (normCode) {
    const byCode = USER_PROFILES.find((p) => p.codeHash === normCode);
    if (byCode) return byCode;
  }
  return null;
}

function persistAuthProfile({ usHash, codeHash }) {
  const profile = findProfileByHashes({ usHash, codeHash });
  const resolvedUsHash = usHash || profile?.usHash || '';
  const resolvedCodeHash = codeHash || profile?.codeHash || '';

  if (resolvedUsHash) {
    localStorage.setItem(INVITE_USER_HASH_KEY, resolvedUsHash);
  }
  if (resolvedCodeHash) {
    localStorage.setItem(INVITE_CODE_HASH_KEY, resolvedCodeHash);
  }
  if (profile) {
    localStorage.setItem(INVITE_USER_PROFILE_KEY, JSON.stringify({
      name: profile.name,
      gender: profile.gender,
      usHash: profile.usHash,
      codeHash: profile.codeHash
    }));
  }
}

function showMessage(text, type) {
  if (!message) return;
  message.textContent = text;
  message.classList.remove('error', 'success');
  if (type) message.classList.add(type);
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return days > 0 ? `${days}д ${hours}:${minutes}:${seconds}` : `${hours}:${minutes}:${seconds}`;
}

function redirectToGreeting(authMeta) {
  if (isRedirecting) return;
  isRedirecting = true;
  persistAuthProfile(authMeta || {});
  localStorage.setItem('invite_auth', 'true');
  sessionStorage.removeItem('invite_legal_acknowledged_session');
  showMessage('Приглашение подтверждено. Открываем поздравление...', 'success');
  window.location.replace('greeting.html');
}

function updateLockState() {
  if (!hasServerTime) {
    renderServerError();
    return false;
  }

  const diff = UNLOCK_AT_MS - getNowMs();

  if (diff > 0) {
    countdownPanel.hidden = false;
    inviteForm.hidden = true;
    countdownTimer.textContent = formatDuration(diff);
    return false;
  }

  countdownPanel.hidden = true;
  inviteForm.hidden = !rawUserParam || isInviteValid ? true : false;
  return true;
}

async function handleUnlockedState() {
  if (!hasServerTime) {
    renderServerError();
    return false;
  }

  await resolveUserHash();

  if (rawUserParam) {
    if (isInviteValid) {
      inviteForm.hidden = true;
      redirectToGreeting({
        usHash: urlUserHash,
        codeHash: INVITES[urlUserHash]
      });
      return true;
    }
    inviteForm.hidden = false;
    showMessage('Ссылка недействительна', 'error');
    return false;
  }

  inviteForm.hidden = false;
  showMessage('');
  return false;
}

if (input) {
  input.addEventListener('input', async () => {
    if (!hasServerTime) {
      renderServerError();
      return;
    }

    let value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (value.length > 4) {
      value = value.slice(0, 4) + '-' + value.slice(4, 8);
    }
    input.value = value;

    if (isChecking) return;

    const cleanValue = value.replace(/-/g, '');

    if (cleanValue.length < 8) {
      showMessage('');
      return;
    }

    if (cleanValue.length === 8) {
      isChecking = true;
      showMessage('Проверяем...');

      const codeHash = await sha256(value);
      const matchedEntry = Object.entries(INVITES).find(([, h]) => h === codeHash);

      if (matchedEntry) {
        const synced = await syncRealTime(matchedEntry[0]);
        if (!synced) {
          renderServerError();
          isChecking = false;
          return;
        }

        if (!updateLockState()) {
          isChecking = false;
          return;
        }

        input.disabled = true;
        redirectToGreeting({
          usHash: matchedEntry[0],
          codeHash: matchedEntry[1]
        });
      } else {
        showMessage('Код неверный, попробуйте ещё раз', 'error');
      }

      isChecking = false;
    }
  });
}

(async function init() {
  if (countdownPanel) countdownPanel.hidden = false;
  if (inviteForm) inviteForm.hidden = true;
  if (countdownTimer) countdownTimer.textContent = '--:--:--';
  showMessage('Сверяем время...');

  await resolveUserHash();

  const synced = await syncRealTime();
  if (!synced) {
    renderServerError();
    return;
  }

  const unlocked = updateLockState();
  if (unlocked) {
    await handleUnlockedState();
    return;
  }

  showMessage(isInviteValid ? 'Ссылка-приглашение найдена. Откроется в полночь.' : '');

  const tickId = setInterval(async () => {
    if (updateLockState()) {
      clearInterval(tickId);
      clearInterval(resyncId);
      await handleUnlockedState();
    }
  }, 1000);

  const resyncId = setInterval(async () => {
    const resynced = await syncRealTime();
    if (!resynced) {
      clearInterval(tickId);
      clearInterval(resyncId);
      renderServerError();
      return;
    }

    if (updateLockState()) {
      clearInterval(tickId);
      clearInterval(resyncId);
      await handleUnlockedState();
    }
  }, 5 * 60 * 1000);
})();
