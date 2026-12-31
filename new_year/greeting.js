// --- ЗАЩИТА СТРАНИЦЫ ---
function safeGetLocalStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function safeSetLocalStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (_) {
    return false;
  }
}

function safeRemoveLocalStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch (_) {}
}

if (safeGetLocalStorage('invite_auth') !== 'true') {
  window.location.replace('index.html');
}

// Исходные ключи (для выгрузки с телефона)
const MAIL_STORAGE_KEY = 'advent_day11_2_winter_mail_v2';
const POLAROID_DB_NAME = 'advent_day14_polaroid_db_v8';
const POLAROID_STORE_NAME = 'polaroids';
const POLAROID_RECORD_KEY = 'day14_current';
const POLAROID_LS_FALLBACK_KEY = 'advent_day14_polaroid_fallback_v8';
const WISH_STORAGE_KEY = 'advent_day17_telescope_v6';

// Отдельные ключи ПК / ландшафта (чтобы не затирать исходные ключи)
const PC_MAIL_STORAGE_KEY = 'greeting_pc_mail_v1';
const PC_WISH_STORAGE_KEY = 'greeting_pc_wish_v1';
const PC_POLAROID_LS_KEY = 'greeting_pc_polaroid_v1';
const PC_BUNDLE_META_KEY = 'greeting_pc_bundle_meta_v1';
const PC_POLAROID_DB_NAME = 'greeting_pc_polaroid_db_v1';
const PC_POLAROID_STORE_NAME = 'polaroids_pc';
const PC_POLAROID_RECORD_KEY = 'pc_current';
const PC_STAGE_STORAGE_KEY = 'greeting_pc_stage_v1';
const PC_WELCOME_SEEN_KEY = 'greeting_pc_welcome_seen_v1';
const PC_SCENE_STATE_KEY = 'greeting_pc_scene_state_v1';
const PC_COMPLETE_KEY = 'greeting_pc_complete_v1';

const SCENE_VIDEO_1_SRC = 'video/scene1.mp4';
const SCENE_BG_VIDEO_SRC = 'video/bg.mp4';
const SCENE_VIDEO_2_SRC = 'video/scene2.mp4';
const SCENE_VIDEO_3_SRC = 'video/scene3.mp4';
const SCENE_VIDEO_4_SRC = 'video/scene4.mp4';
const SCENE_VIDEO_5_SRC = 'video/scene5.mp4';

const PISMO_AUDIO_SRC = 'audio/pismo.mp3';
const ZELANIE_AUDIO_SRC = 'audio/zelanie.mp3';
const ZELANIE_2_AUDIO_SRC = 'audio/zelanie2.mp3';
const PERSONAL_GREETINGS_URL = 'personal_greetings-v2.json';

const LETTER_WORD_INTERVAL_MS = 400;
const LETTER_HOLD_AFTER_END_MS = 10000;
const WISH_SECOND_PER_WORD_MS = 1000;

// Окно показа прибитого фото (в секундах)
const PHOTO_HANG_START_SEC = 0;
const PHOTO_HANG_END_SEC = 33;

const PC_STAGE_UPLOAD = 'upload_required';
const PC_STAGE_READY = 'scene_ready';

const PHASE_UPLOAD = 'upload_required';
const PHASE_WELCOME = 'welcome_modal';
const PHASE_SCENE1 = 'scene1';
const PHASE_BG_PISMO = 'bg_pismo';
const PHASE_LETTER_TYPING = 'letter_typing';
const PHASE_LETTER_HOLD = 'letter_hold';
const PHASE_SCENE2 = 'scene2';
const PHASE_GREETING_1 = 'greeting_1';
const PHASE_SCENE3 = 'scene3';
const PHASE_GREETING_2 = 'greeting_2';
const PHASE_SCENE4 = 'scene4';
const PHASE_GREETING_3 = 'greeting_3';
const PHASE_SCENE5 = 'scene5';
const PHASE_ZELANIE_AUDIO = 'zelanie_audio';
const PHASE_ZELANIE_TEXT = 'zelanie_text';
const PHASE_ZELANIE_2 = 'zelanie_2';
const PHASE_COMPLETE = 'complete';

const FALLBACK_PERSONAL_GREETINGS = {
  'andrusha1.mp3': 'Я вижу, Андрюша, что с тобой у Маратика этот год прошёл по-настоящему тепло и легко. Никаких лишних сложностей и драм — просто нормальное, живое общение, после которого всегда остаётся хорошее настроение.',
  'andrusha2.mp3': 'Здесь, в тишине зимнего поля, он вспоминает, какой ты человек. Маратик вообще считает, что ты, наверное, самый добрый парень на свете — и при этом с тобой всегда дико весело и забавно, какую бы дичь вы ни обсуждали.',
  'andrusha3.mp3': 'Маратик очень рад, что вы так хорошо общаетесь. Пусть в новом году твоя доброта возвращается к тебе вдвойне, поменьше будет поводов грузиться и побольше — смеяться.',
  'dimka1.mp3': 'Я вижу, Димка, что за этот год вы с ним стали по-настоящему хорошими друзьями. Правда, у Маратика в голове до сих пор иногда включается его любимая пластинка — ему всё кажется, что он со своими мыслями и рассказами тебе жутко надоедает.',
  'dimka2.mp3': 'Здесь, в тишине зимнего поля, он вспоминает, как часто ты выручал его простым молчанием и вниманием. Без лишних нравоучений и дежурных фраз — просто умел по-настоящему выслушать, когда у Маратика в голове творился полный бардак. А в наше время это редкий талант.',
  'dimka3.mp3': 'Маратик очень ценит вашу дружбу. Пусть в новом году у тебя самого всегда будет на кого опереться, чтобы твои дела шли легко, а в жизни было побольше поводов выдохнуть и улыбнуться. И да — Марат всё равно продолжит тебе писать, так что смирись.',
  'illusha1.mp3': 'Я вижу, Ильюша, что с тобой у Маратика весь этот год прошёл на отличной ноте. Вы оба не упускали шанса лишний раз друг друга подколоть — и в этом лёгком, живом общении никогда не было ни фальши, ни лишнего напряжения.',
  'illusha2.mp3': 'Здесь, в тишине зимнего поля, он вспоминает, как круто сочетаются в тебе две редкие вещи. С одной стороны — с тобой просто дико весело. А с другой — в любой момент можно нормально выговориться, попросить дельный совет и точно знать, что тебя услышат без лишних нотаций.',
  'illusha3.mp3': 'Маратик очень ценит вашу дружбу и то, что на тебя всегда можно положиться. Пусть в новом году у тебя будет побольше поводов поржать от души, поменьше заморочек, а все твои планы сбываются так же легко, как ты находишь повод для шуток.',
  'nikusha1.mp3': 'Я помню, Никуша, как много значила для него ваша дружба. Но за этот год между вами выросла целая зима из ссор, молчания и холодного безразличия. И теперь вы стоите по разные стороны этой тишины.',
  'nikusha2.mp3': 'Здесь, в тишине зимнего поля, он вспоминает не ссоры и не обиды. Он помнит другое: как ты искренне переживала за него, поддерживала в тяжёлые дни и просто была рядом, когда это было по-настоящему нужно.',
  'nikusha3.mp3': 'Маратик не знает, получится ли у вас когда-нибудь вернуть прежнее общение. Но он точно знает одно: он искренне рад, что вы были знакомы, и благодарен тебе за всё хорошее, что ты для него сделала. Пусть в новом году у тебя всё сложится счастливо — даже если дальше вы пойдёте разными путями.',
  'projor1.mp3': 'Я вижу, Прохор, что этот год сделал вашу с ним дружбу только крепче. Сколько раз вы сидели за разговорами, выручали друг друга в нужный момент и просто оставались рядом, когда это требовалось — без лишних слов и сложных условий.',
  'projor2.mp3': 'Здесь, в тишине зимнего поля, он вспоминает, как ценно твоё отношение. За то, что ты всегда готов выслушать, подставить плечо и выручить, не задавая лишних вопросов. На таких людях, как ты, вообще держится вера в нормальную дружбу.',
  'projor3.mp3': 'Маратик очень благодарен тебе за этот год и за то, что ты всегда остаёшься собой. Пусть в новом году у тебя самого всё складывается ровно так, как ты задумал, поменьше лишней суеты и побольше поводов гордиться собой. И знай: если что-то понадобится — Марат всегда на связи.',
  'sanya1.mp3': 'Я вижу, Саня, что с тобой у Маратика всё просто и без лишних заморочек. Весь этот год вы общались, травили шутки и подкалывали друг друга при каждом удобном случае — и в этом, честно говоря, больше живого тепла, чем в любых громких словах.',
  'sanya2.mp3': 'Здесь, в тишине зимнего поля, он вспоминает, как с тобой легко. За то, что рядом с тобой не нужно строить из себя кого-то важного — можно просто посмеяться, отдохнуть головой и по-настоящему круто провести время.',
  'sanya3.mp3': 'Пусть в новом году у тебя будет побольше удачи, крутых событий и поводов поржать от души. А нормальные подколы Марат тебе ещё обязательно обеспечит.',
  'sashenka1.mp3': 'Я вижу, Сашенька, что в этом году вы с ним пересекались не так часто, как раньше — у каждого закрутились свои дела и заботы. Но с моей высоты отлично видно, что даже редкие встречи не сделали вас чужими: когда вы снова на связи, дистанция будто сама собой исчезает.',
  'sashenka2.mp3': 'Здесь, в тишине зимнего поля, он вспоминает, как с тобой легко. За то, что с тобой всегда можно нормально поговорить, обсудить любую ерунду или что-то важное — и при этом всё равно от души посмеяться, как в старые добрые.',
  'sashenka3.mp3': 'Маратик очень рад, что ваша дружба не теряется со временем. Пусть в новом году у тебя будет побольше лёгкости, крутых событий и поводов искренне улыбаться. А времени на то, чтобы просто посидеть и поболтать, у вас двоих обязательно станет чуть больше.',
  'sava1.mp3': 'Я вижу, Сава, что вы с ним делите не просто дружбу, а буквально одну крышу над головой. За этот год у вас под одной дверью происходило столько всего, что хватило бы на целый сериал — со своими приколами, спорами и бытовыми заморочками.',
  'sava2.mp3': 'Здесь, в тишине зимнего поля, он вспоминает не те моменты, когда вы друг друга раздражали — куда же без этого, когда живёшь вместе. Он помнит другое: как приятно с тобой просто посидеть, поболтать обо всём на свете.',
  'sava3.mp3': 'Маратик рад, что этот год вы прошли бок о бок. Пусть в новом году у тебя всё складывается легко, поменьше бытовой суеты, побольше крутых моментов и чтобы нервы у вас обоих оставались в порядке. А остальное вы точно разгребёте (или разопьете).'
};

let personalGreetingsDict = { ...FALLBACK_PERSONAL_GREETINGS };

async function loadPersonalGreetings() {
  try {
    const res = await fetch(PERSONAL_GREETINGS_URL, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && typeof data === 'object') {
      personalGreetingsDict = { ...FALLBACK_PERSONAL_GREETINGS, ...data };
    }
  } catch (_) {}
}
loadPersonalGreetings();

// Ключи сохранённого профиля приглашения
const INVITE_USER_HASH_KEY = 'invite_user_hash';
const INVITE_CODE_HASH_KEY = 'invite_code_hash';
const INVITE_USER_PROFILE_KEY = 'invite_user_profile';

const USER_PROFILES = [
  { name: 'Прохор', audioPrefix: 'projor', gender: 'm', usHash: '3b9f2107b03f4a5a883d65beec2ba2f97f82e7675e94488c553eb5b3f415842e', codeHash: '4d076dd11a34e007fb12241cc86f1f23a59ac27e05eb339be39048649916816f' },
  { name: 'Андрюша', audioPrefix: 'andrusha', gender: 'm', usHash: '02a7bb0800e8f5f081df92049d61c49e3d6bc438d798035653253cf14176f23d', codeHash: 'b7f951a445138ecabbebcf013f10a39504c4ea462f45e1c5c19064d62016d9a8' },
  { name: 'Саня', audioPrefix: 'sanya', gender: 'm', usHash: '4960bdb888fa12b548ebb2845fa5251d7dc5935033886858675e34a9a3b07819', codeHash: '84a993b63d2ef50c08b27109c9da3bb0482bf449802c1ed1c28dd9732f764780' },
  { name: 'Денис', audioPrefix: 'denis', gender: 'm', usHash: '166cec8c95c8a69d03b7dd05e12a69ee0df594e1c476cd8d1ce651c6b4a24e3e', codeHash: '17c173d3d4e5d17d354e6959604e336abace004093620d564438e6a0b66be545' },
  { name: 'Ильюша', audioPrefix: 'illusha', gender: 'm', usHash: '15664e2a89792eb6f66da1646825463e1e7347691380819250d06335384a6752', codeHash: 'b670a7af2baff251318eb079747a9afc3ccff994836622ca8f6d02cd1411af90' },
  { name: 'Никуша', audioPrefix: 'nikusha', gender: 'f', usHash: 'd5d3931b335d6b8a8bff6743514834332d6d8e7a3aa1df712c9eeea97c1a2a28', codeHash: 'aa090b5e9989390a507c1afbb0062410b95e9bba094e1ea0c33ea9dd17e6a333' },
  { name: 'Сава', audioPrefix: 'sava', gender: 'm', usHash: '10a4037f8b328c42e632bd88aa18e9e6685086d2cd75f585b481f3a02f899d8c', codeHash: '2ed349b31ac8fcc39660f056ff83e2f6e5e90d4c982d8029cb3865e71106a287' },
  { name: 'Сашенька', audioPrefix: 'sashenka', gender: 'f', usHash: 'c943011564332229c2500dcec3b9bc988db783db9d700a7a5e8904f86d5b5d8d', codeHash: '1496ab344e6ab3f901d3ef4c9cf7761af3a92ef97dd94ee910c7bc851ba06118' },
  { name: 'Димка', audioPrefix: 'dimka', gender: 'm', usHash: '29c4cf2fffb85919159e2ff1d6f74b49fc832bad887f91d069c3b52d5f4f225e', codeHash: '81ea7a766c9d04babe4176cad1c33bf24d1ed98868253bfdf5ea22ef926de1a0' },
  { name: 'Никита', audioPrefix: 'nikita', gender: 'm', usHash: '012786cf082980cdbf8563aff5dc71febd0f92eb6837fea83808d6c70825b5da', codeHash: '70450a4c046f17d602fe61fb547b86f5da3d61c75ea816c89a3345f8b9247d8d' }
];

function readJsonLocalStorage(key) {
  try {
    const raw = safeGetLocalStorage(key);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function writeJsonLocalStorage(key, value) {
  try {
    return safeSetLocalStorage(key, JSON.stringify(value));
  } catch (_) {
    return false;
  }
}

function getPcStage() {
  return safeGetLocalStorage(PC_STAGE_STORAGE_KEY) || PC_STAGE_UPLOAD;
}

function setPcStage(stage) {
  safeSetLocalStorage(PC_STAGE_STORAGE_KEY, stage);
}

function hasSeenWelcome() {
  return safeGetLocalStorage(PC_WELCOME_SEEN_KEY) === 'true';
}

function markWelcomeSeen() {
  safeSetLocalStorage(PC_WELCOME_SEEN_KEY, 'true');
}

function readSceneState() {
  const raw = readJsonLocalStorage(PC_SCENE_STATE_KEY);
  if (!raw || typeof raw !== 'object') {
    return { phase: PHASE_UPLOAD, videoSrc: SCENE_VIDEO_1_SRC, currentTime: 0, fullscreenIntent: false };
  }
  return {
    phase: typeof raw.phase === 'string' ? raw.phase : PHASE_UPLOAD,
    videoSrc: typeof raw.videoSrc === 'string' && raw.videoSrc.trim() ? raw.videoSrc.trim() : SCENE_VIDEO_1_SRC,
    currentTime: Number.isFinite(Number(raw.currentTime)) && Number(raw.currentTime) >= 0 ? Number(raw.currentTime) : 0,
    fullscreenIntent: Boolean(raw.fullscreenIntent)
  };
}

function persistSceneState(patch = {}) {
  const current = readSceneState();
  const next = {
    phase: patch.phase !== undefined ? patch.phase : current.phase,
    videoSrc: patch.videoSrc !== undefined ? patch.videoSrc : current.videoSrc,
    currentTime: patch.currentTime !== undefined ? Math.max(0, Number(patch.currentTime) || 0) : current.currentTime,
    fullscreenIntent: patch.fullscreenIntent !== undefined ? Boolean(patch.fullscreenIntent) : current.fullscreenIntent,
    updatedAt: Date.now()
  };
  writeJsonLocalStorage(PC_SCENE_STATE_KEY, next);
  return next;
}

function findUserProfile({ usHash, codeHash, name } = {}) {
  const normUs = typeof usHash === 'string' ? usHash.trim().toLowerCase() : '';
  const normCode = typeof codeHash === 'string' ? codeHash.trim().toLowerCase() : '';
  const normName = typeof name === 'string' ? name.trim().toLowerCase() : '';

  if (normUs) {
    const byUs = USER_PROFILES.find((p) => p.usHash === normUs);
    if (byUs) return byUs;
  }
  if (normCode) {
    const byCode = USER_PROFILES.find((p) => p.codeHash === normCode);
    if (byCode) return byCode;
  }
  if (normName) {
    const byName = USER_PROFILES.find((p) => p.name.toLowerCase() === normName);
    if (byName) return byName;
  }
  return null;
}

function resolveCurrentProfile(bundle) {
  const storedProfile = readJsonLocalStorage(INVITE_USER_PROFILE_KEY);
  if (storedProfile && storedProfile.name) {
    return findUserProfile(storedProfile) || storedProfile;
  }

  const params = new URLSearchParams(window.location.search);
  const urlUsHash = params.get('us');
  const storedUsHash = safeGetLocalStorage(INVITE_USER_HASH_KEY);
  const storedCodeHash = safeGetLocalStorage(INVITE_CODE_HASH_KEY);

  return (
    findUserProfile({
      usHash: bundle?.user?.usHash || urlUsHash || storedUsHash,
      codeHash: bundle?.user?.codeHash || storedCodeHash,
      name: bundle?.user?.name
    }) || null
  );
}

function formatWelcomeMessage(profile) {
  const name = profile?.name ? `${profile.name}, ты ` : 'Ты ';
  const readyWord = profile?.gender === 'f' ? 'готова' : 'готов';
  return (
    `${name}${readyWord} погрузиться в новогоднюю сказку, где за каждым огоньком гирлянды ` +
    `прячутся тёплые воспоминания, тихий звон снежинок и маленькие чудеса уходящего года? ` +
    `Пусть эта ночь встретит тебя светом, уютом и предвкушением самого главного праздника.`
  );
}

function openDb(dbName, storeName) {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(dbName, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(storeName)) {
        db.createObjectStore(storeName);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function loadPolaroidFromDb(dbName, storeName, recordKey, fallbackLsKey) {
  return new Promise((resolve) => {
    const fallback = () => resolve(readJsonLocalStorage(fallbackLsKey));

    openDb(dbName, storeName)
      .then((db) => {
        try {
          const tx = db.transaction(storeName, 'readonly');
          const getReq = tx.objectStore(storeName).get(recordKey);
          getReq.onsuccess = () => resolve(getReq.result || readJsonLocalStorage(fallbackLsKey));
          getReq.onerror = fallback;
        } catch (_) {
          fallback();
        }
      })
      .catch(fallback);
  });
}

async function savePcPolaroidRecord(record) {
  if (!record) return;
  try {
    const db = await openDb(PC_POLAROID_DB_NAME, PC_POLAROID_STORE_NAME);
    await new Promise((resolve, reject) => {
      const tx = db.transaction(PC_POLAROID_STORE_NAME, 'readwrite');
      tx.objectStore(PC_POLAROID_STORE_NAME).put(record, PC_POLAROID_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    safeRemoveLocalStorage(PC_POLAROID_LS_KEY);
  } catch (_) {
    writeJsonLocalStorage(PC_POLAROID_LS_KEY, record);
  }
}

async function clearPcPolaroidRecord() {
  safeRemoveLocalStorage(PC_POLAROID_LS_KEY);
  try {
    const db = await openDb(PC_POLAROID_DB_NAME, PC_POLAROID_STORE_NAME);
    await new Promise((resolve, reject) => {
      const tx = db.transaction(PC_POLAROID_STORE_NAME, 'readwrite');
      tx.objectStore(PC_POLAROID_STORE_NAME).delete(PC_POLAROID_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch (_) {}
}

function triggerJsonDownload(payload, filename) {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function normalizeBundle(raw, fallbackPolaroid) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  const letter = obj.letter && typeof obj.letter === 'object'
    ? {
        sealed: Boolean(obj.letter.sealed),
        text: typeof obj.letter.text === 'string' ? obj.letter.text : '',
        createdAt: obj.letter.createdAt || null
      }
    : null;

  const photoSrc = obj.photo && typeof obj.photo === 'object' ? obj.photo : fallbackPolaroid;
  const photo = photoSrc
    ? {
        finalized: Boolean(photoSrc.finalized),
        caption: typeof photoSrc.caption === 'string' ? photoSrc.caption : '',
        savedAt: photoSrc.savedAt || null,
        dataUrl: photoSrc.dataUrl || null,
        finalCardDataUrl: photoSrc.finalCardDataUrl || null
      }
    : null;

  const wish = obj.wish && typeof obj.wish === 'object'
    ? {
        text: typeof obj.wish.text === 'string' ? obj.wish.text : '',
        completed: Boolean(obj.wish.completed ?? obj.wish.wishCompleted)
      }
    : null;

  const profile = findUserProfile({
    usHash: obj.user?.usHash || obj.usHash,
    codeHash: obj.user?.codeHash || obj.codeHash,
    name: obj.user?.name || obj.name
  });

  return {
    version: obj.version || 1,
    exportedAt: obj.exportedAt || null,
    user: profile
      ? { name: profile.name, audioPrefix: profile.audioPrefix, gender: profile.gender, usHash: profile.usHash, codeHash: profile.codeHash }
      : (obj.user && typeof obj.user === 'object' ? obj.user : null),
    letter,
    photo,
    wish
  };
}

// --- ОВЕРЛЕЙ ПРИБИТОГО ФОТО (0–33 СЕК В SCENE1, ТОЛЬКО ЕСЛИ ФОТО ЕСТЬ) ---
const photoHangOverlay = document.getElementById('photo-hang-overlay');
const hangingPhotoImg = document.getElementById('hanging-photo-img');
const sceneStage = document.getElementById('scene-stage');
const sceneVideo = document.getElementById('scene-video');
let scenePhotoSrc = null;

function extractPhotoSrc(record) {
  if (!record || typeof record !== 'object') return null;
  const src = record.finalCardDataUrl || record.dataUrl || null;
  return typeof src === 'string' && src.trim() ? src.trim() : null;
}

async function loadPcPolaroidPhotoSrc() {
  const record = await loadPolaroidFromDb(
    PC_POLAROID_DB_NAME,
    PC_POLAROID_STORE_NAME,
    PC_POLAROID_RECORD_KEY,
    PC_POLAROID_LS_KEY
  );
  return extractPhotoSrc(record);
}

function isScene1Active() {
  if (!sceneVideo) return false;
  return (sceneVideo.getAttribute('src') || '').includes(SCENE_VIDEO_1_SRC);
}

function updateHangingPhotoVisibility() {
  if (!photoHangOverlay || !hangingPhotoImg || !sceneVideo) return;
  if (!scenePhotoSrc || !isScene1Active()) {
    photoHangOverlay.hidden = true;
    return;
  }
  const t = Number(sceneVideo.currentTime) || 0;
  const inWindow = t >= PHOTO_HANG_START_SEC && t <= PHOTO_HANG_END_SEC;
  if (!inWindow) {
    photoHangOverlay.hidden = true;
    return;
  }
  if (hangingPhotoImg.getAttribute('src') !== scenePhotoSrc) {
    hangingPhotoImg.src = scenePhotoSrc;
  }
  photoHangOverlay.hidden = false;
}

async function refreshScenePhoto() {
  scenePhotoSrc = await loadPcPolaroidPhotoSrc();
  if (!scenePhotoSrc && hangingPhotoImg) {
    hangingPhotoImg.removeAttribute('src');
  }
  updateHangingPhotoVisibility();
}

async function saveBundleToPcStorage(bundle, fileName) {
  if (bundle.letter && bundle.letter.text.trim()) {
    writeJsonLocalStorage(PC_MAIL_STORAGE_KEY, bundle.letter);
  } else {
    safeRemoveLocalStorage(PC_MAIL_STORAGE_KEY);
  }

  if (bundle.wish && bundle.wish.text.trim()) {
    writeJsonLocalStorage(PC_WISH_STORAGE_KEY, bundle.wish);
  } else {
    safeRemoveLocalStorage(PC_WISH_STORAGE_KEY);
  }

  if (bundle.photo && extractPhotoSrc(bundle.photo)) {
    await savePcPolaroidRecord(bundle.photo);
  } else {
    await clearPcPolaroidRecord();
  }

  writeJsonLocalStorage(PC_BUNDLE_META_KEY, {
    fileName: fileName || null,
    importedAt: new Date().toISOString(),
    exportedAt: bundle.exportedAt || null,
    version: bundle.version || 1,
    user: bundle.user || null
  });
  await refreshScenePhoto();
}

async function buildLocalBundle() {
  const mail = readJsonLocalStorage(MAIL_STORAGE_KEY);
  const wishRaw = readJsonLocalStorage(WISH_STORAGE_KEY);
  const polaroid = await loadPolaroidFromDb(
    POLAROID_DB_NAME,
    POLAROID_STORE_NAME,
    POLAROID_RECORD_KEY,
    POLAROID_LS_FALLBACK_KEY
  );
  const profile = resolveCurrentProfile(null);

  return normalizeBundle(
    {
      version: 1,
      exportedAt: new Date().toISOString(),
      user: profile
        ? { name: profile.name, audioPrefix: profile.audioPrefix, gender: profile.gender, usHash: profile.usHash, codeHash: profile.codeHash }
        : null,
      letter: mail,
      photo: polaroid,
      wish: wishRaw ? { text: wishRaw.wish, completed: wishRaw.wishCompleted } : null
    },
    polaroid
  );
}

async function exportGreetingBundle() {
  const bundle = await buildLocalBundle();
  const datePart = new Date().toISOString().slice(0, 10);
  triggerJsonDownload(bundle, `winter-greeting-export-${datePart}.json`);
  return [
    bundle.letter && bundle.letter.text ? 'письмо' : null,
    bundle.photo && (bundle.photo.finalCardDataUrl || bundle.photo.dataUrl) ? 'фото' : null,
    bundle.wish && bundle.wish.text ? 'желание' : null
  ].filter(Boolean);
}

// --- ОВЕРЛЕИ ПИСЬМА, ПОЗДРАВЛЕНИЙ И ЖЕЛАНИЯ ---
let letterOverlay = null;
let letterPaper = null;
let subtitleOverlay = null;
let subtitleBox = null;
let wordTimerId = null;
let holdTimerId = null;
let activeAudio = null;
let activePhase = PHASE_UPLOAD;

function clearTimers() {
  if (wordTimerId !== null) {
    clearInterval(wordTimerId);
    wordTimerId = null;
  }
  if (holdTimerId !== null) {
    clearTimeout(holdTimerId);
    holdTimerId = null;
  }
}

function hideLetterOverlay() {
  clearTimers();
  if (letterOverlay) {
    letterOverlay.remove();
    letterOverlay = null;
    letterPaper = null;
  }
  const staticOverlay = document.getElementById('letter-overlay');
  if (staticOverlay) staticOverlay.remove();
}

function hideSubtitleOverlay() {
  if (holdTimerId !== null) {
    clearTimeout(holdTimerId);
    holdTimerId = null;
  }
  if (subtitleOverlay) {
    subtitleOverlay.remove();
    subtitleOverlay = null;
    subtitleBox = null;
  }
}

function stopActiveAudio() {
  if (!activeAudio) return;
  try {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.pause();
    activeAudio.currentTime = 0;
  } catch (_) {}
  activeAudio = null;
}

function ensurePaperOverlay(initialText) {
  if (!sceneStage) return null;
  hideLetterOverlay();

  letterOverlay = document.createElement('div');
  letterOverlay.id = 'letter-overlay';
  letterOverlay.style.cssText = [
    'position:absolute',
    'inset:0',
    'z-index:48',
    'display:flex',
    'align-items:center',
    'justify-content:center',
    'padding:32px',
    'pointer-events:none',
    'background:rgba(5,10,24,0.22)'
  ].join(';');

  letterPaper = document.createElement('div');
  letterPaper.style.cssText = [
    'width:min(740px,86vw)',
    'min-height:min(360px,52vh)',
    'max-height:76vh',
    'overflow:auto',
    'padding:38px 44px',
    'border-radius:10px',
    'background:linear-gradient(175deg,#fcf7eb 0%,#f5e8cc 55%,#ead6b0 100%)',
    'border:1px solid rgba(138,104,62,0.38)',
    'box-shadow:0 24px 60px rgba(8,6,4,0.52),inset 0 0 42px rgba(166,124,72,0.2)',
    'color:#2d2116',
    'font-family:Georgia,"Times New Roman",serif',
    'font-size:clamp(1.05rem,2.1vw,1.45rem)',
    'line-height:1.8',
    'white-space:pre-wrap',
    'text-align:left'
  ].join(';');
  letterPaper.textContent = initialText;

  letterOverlay.appendChild(letterPaper);
  sceneStage.appendChild(letterOverlay);
  return letterPaper;
}

function showInstantTextOverlay(text) {
  if (!sceneStage) return;
  hideSubtitleOverlay();

  subtitleOverlay = document.createElement('div');
  subtitleOverlay.style.cssText = [
    'position:absolute',
    'inset:0',
    'z-index:48',
    'display:flex',
    'align-items:flex-end',
    'justify-content:center',
    'padding:0 36px 56px',
    'pointer-events:none'
  ].join(';');

  subtitleBox = document.createElement('div');
  subtitleBox.style.cssText = [
    'max-width:min(920px,90vw)',
    'padding:20px 28px',
    'border-radius:14px',
    'background:rgba(6,13,34,0.78)',
    'border:1px solid rgba(255,217,122,0.35)',
    'box-shadow:0 16px 40px rgba(0,0,0,0.45)',
    'color:#f4f7ff',
    'font-size:clamp(1.05rem,2vw,1.38rem)',
    'line-height:1.65',
    'text-align:center'
  ].join(';');
  subtitleBox.textContent = text;

  subtitleOverlay.appendChild(subtitleBox);
  sceneStage.appendChild(subtitleOverlay);
}

function getLetterText() {
  const mail = readJsonLocalStorage(PC_MAIL_STORAGE_KEY);
  return mail && typeof mail.text === 'string' ? mail.text.trim() : '';
}

function getWishText() {
  const wish = readJsonLocalStorage(PC_WISH_STORAGE_KEY);
  return wish && typeof wish.text === 'string' ? wish.text.trim() : '';
}

function playBgVideoLoop() {
  if (!sceneStage || !sceneVideo) return;
  sceneVideo.loop = true;
  sceneVideo.controls = false;
  if (sceneVideo.getAttribute('src') !== SCENE_BG_VIDEO_SRC) {
    sceneVideo.src = SCENE_BG_VIDEO_SRC;
  }
  sceneStage.hidden = false;
  document.body.classList.add('scene-active');
  updateHangingPhotoVisibility();
  syncVideoFrameBounds();
  const p = sceneVideo.play();
  if (p && typeof p.catch === 'function') p.catch(() => {});
}

function startLetterTyping(onComplete) {
  clearTimers();
  hideSubtitleOverlay();

  const letterText = getLetterText();
  if (!letterText) {
    hideLetterOverlay();
    if (typeof onComplete === 'function') onComplete();
    return;
  }

  const words = letterText.split(/\s+/).filter(Boolean);
  const paper = ensurePaperOverlay(words[0] || '');
  if (!paper) return;

  activePhase = PHASE_LETTER_TYPING;
  persistSceneState({ phase: PHASE_LETTER_TYPING, videoSrc: SCENE_BG_VIDEO_SRC, currentTime: 0 });

  const finishTyping = () => {
    activePhase = PHASE_LETTER_HOLD;
    persistSceneState({ phase: PHASE_LETTER_HOLD, videoSrc: SCENE_BG_VIDEO_SRC, currentTime: 0 });
    holdTimerId = window.setTimeout(() => {
      hideLetterOverlay();
      if (typeof onComplete === 'function') onComplete();
    }, LETTER_HOLD_AFTER_END_MS);
  };

  if (words.length <= 1) {
    finishTyping();
    return;
  }

  let index = 1;
  wordTimerId = window.setInterval(() => {
    if (index < words.length) {
      paper.textContent += ` ${words[index]}`;
      index += 1;
    }
    if (index >= words.length) {
      clearInterval(wordTimerId);
      wordTimerId = null;
      finishTyping();
    }
  }, LETTER_WORD_INTERVAL_MS);
}

function startBgAndPismoAudio() {
  if (!getLetterText()) {
    openScene2();
    return;
  }

  hideLetterOverlay();
  hideSubtitleOverlay();
  stopActiveAudio();

  activePhase = PHASE_BG_PISMO;
  persistSceneState({ phase: PHASE_BG_PISMO, videoSrc: SCENE_BG_VIDEO_SRC, currentTime: 0 });
  playBgVideoLoop();

  const audio = new Audio(PISMO_AUDIO_SRC);
  activeAudio = audio;
  const next = () => startLetterTyping(() => openScene2());
  audio.onended = next;
  audio.onerror = next;
  const p = audio.play();
  if (p && typeof p.catch === 'function') p.catch(next);
}

function openScene2() {
  hideLetterOverlay();
  hideSubtitleOverlay();
  stopActiveAudio();
  openSceneVideo({ autoplay: true, videoSrc: SCENE_VIDEO_2_SRC, startTime: 0, phase: PHASE_SCENE2 });
}

function startPersonalGreeting(num, onComplete) {
  hideLetterOverlay();
  stopActiveAudio();
  playBgVideoLoop();

  const meta = readJsonLocalStorage(PC_BUNDLE_META_KEY);
  const profile = resolveCurrentProfile(meta);
  const prefix = profile?.audioPrefix || (profile?.name ? profile.name.toLowerCase() : 'andrusha');
  const key = `${prefix}${num}.mp3`;
  const text = personalGreetingsDict[key] || '';

  const phaseMap = { 1: PHASE_GREETING_1, 2: PHASE_GREETING_2, 3: PHASE_GREETING_3 };
  activePhase = phaseMap[num] || PHASE_GREETING_1;
  persistSceneState({ phase: activePhase, videoSrc: SCENE_BG_VIDEO_SRC, currentTime: 0 });

  if (text) showInstantTextOverlay(text);

  const audio = new Audio(`audio/${key}`);
  activeAudio = audio;
  const finish = () => {
    hideSubtitleOverlay();
    if (typeof onComplete === 'function') onComplete();
  };
  audio.onended = finish;
  audio.onerror = finish;
  const p = audio.play();
  if (p && typeof p.catch === 'function') p.catch(finish);
}

function finishGreetingAndReload() {
  stopActiveAudio();
  clearTimers();
  hideLetterOverlay();
  hideSubtitleOverlay();

  activePhase = PHASE_COMPLETE;
  safeSetLocalStorage(PC_COMPLETE_KEY, 'true');
  persistSceneState({ phase: PHASE_COMPLETE, videoSrc: SCENE_BG_VIDEO_SRC, currentTime: 0, fullscreenIntent: false });

  if (sceneStage) {
    sceneStage.hidden = false;
    sceneStage.style.background = '#000000';
  }
  if (sceneVideo) {
    sceneVideo.pause();
    sceneVideo.removeAttribute('src');
    sceneVideo.load();
  }

  const exitFs =
    document.exitFullscreen ||
    document.webkitExitFullscreen ||
    document.msExitFullscreen;
  if (typeof exitFs === 'function' && (document.fullscreenElement || document.webkitFullscreenElement)) {
    try {
      const res = exitFs.call(document);
      if (res && typeof res.catch === 'function') res.catch(() => {});
    } catch (_) {}
  }

  window.setTimeout(() => {
    window.location.reload();
  }, 350);
}

function startZelanieFlow() {
  const wishText = getWishText();
  if (!wishText) {
    finishGreetingAndReload();
    return;
  }

  hideLetterOverlay();
  hideSubtitleOverlay();
  stopActiveAudio();
  playBgVideoLoop();

  activePhase = PHASE_ZELANIE_AUDIO;
  persistSceneState({ phase: PHASE_ZELANIE_AUDIO, videoSrc: SCENE_BG_VIDEO_SRC, currentTime: 0 });

  const afterZelanieAudio = () => {
    const currentWish = getWishText();
    if (!currentWish) {
      finishGreetingAndReload();
      return;
    }

    activePhase = PHASE_ZELANIE_TEXT;
    persistSceneState({ phase: PHASE_ZELANIE_TEXT, videoSrc: SCENE_BG_VIDEO_SRC, currentTime: 0 });

    const wordCount = Math.max(1, currentWish.split(/\s+/).filter(Boolean).length);
    showInstantTextOverlay(currentWish);

    holdTimerId = window.setTimeout(() => {
      hideSubtitleOverlay();
      startZelanie2Audio();
    }, wordCount * WISH_SECOND_PER_WORD_MS);
  };

  const audio = new Audio(ZELANIE_AUDIO_SRC);
  activeAudio = audio;
  audio.onended = afterZelanieAudio;
  audio.onerror = afterZelanieAudio;
  const p = audio.play();
  if (p && typeof p.catch === 'function') p.catch(afterZelanieAudio);
}

function startZelanie2Audio() {
  if (!getWishText()) {
    finishGreetingAndReload();
    return;
  }

  hideLetterOverlay();
  hideSubtitleOverlay();
  stopActiveAudio();
  playBgVideoLoop();

  activePhase = PHASE_ZELANIE_2;
  persistSceneState({ phase: PHASE_ZELANIE_2, videoSrc: SCENE_BG_VIDEO_SRC, currentTime: 0 });

  const audio = new Audio(ZELANIE_2_AUDIO_SRC);
  activeAudio = audio;
  audio.onended = finishGreetingAndReload;
  audio.onerror = finishGreetingAndReload;
  const p = audio.play();
  if (p && typeof p.catch === 'function') p.catch(finishGreetingAndReload);
}

function showCompletedModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'welcome-backdrop';
  backdrop.innerHTML = `
    <div class="welcome-modal">
      <div class="gate-badge welcome-badge">Завершено</div>
      <h2 class="welcome-title">Вы уже просмотрели поздравление</h2>
      <p class="welcome-text">Этот новогодний путь уже пройден до конца. Спасибо, что заглянули.</p>
    </div>
  `;
  document.body.appendChild(backdrop);
}

// --- МОДАЛЬНОЕ ОКНО ПРИВЕТСТВИЯ, СЦЕНА И РАМКА ПОД ВИДЕО ---
const welcomeModal = document.getElementById('welcome-modal');
const welcomeText = document.getElementById('welcome-modal-text');
const welcomeCloseBtn = document.getElementById('welcome-close-btn');

let pendingSeekTime = null;
let lastSavedTime = -1;

function syncVideoFrameBounds() {
  if (!sceneStage || sceneStage.hidden || !sceneVideo) return;
  const stageRect = sceneStage.getBoundingClientRect();
  const stageW = stageRect.width;
  const stageH = stageRect.height;
  if (stageW <= 0 || stageH <= 0) return;

  const vw = sceneVideo.videoWidth;
  const vh = sceneVideo.videoHeight;

  let boxW = stageW;
  let boxH = stageH;
  let boxLeft = stageRect.left;
  let boxTop = stageRect.top;

  if (vw > 0 && vh > 0) {
    const videoRatio = vw / vh;
    const stageRatio = stageW / stageH;
    if (stageRatio > videoRatio) {
      boxH = stageH;
      boxW = stageH * videoRatio;
      boxLeft = stageRect.left + (stageW - boxW) / 2;
    } else {
      boxW = stageW;
      boxH = stageW / videoRatio;
      boxTop = stageRect.top + (stageH - boxH) / 2;
    }
  }

  const rootStyle = document.documentElement.style;
  rootStyle.setProperty('--video-frame-left', `${Math.round(boxLeft)}px`);
  rootStyle.setProperty('--video-frame-top', `${Math.round(boxTop)}px`);
  rootStyle.setProperty('--video-frame-width', `${Math.round(boxW)}px`);
  rootStyle.setProperty('--video-frame-height', `${Math.round(boxH)}px`);

  if (photoHangOverlay) {
    photoHangOverlay.style.left = `${Math.round(boxLeft)}px`;
    photoHangOverlay.style.top = `${Math.round(boxTop)}px`;
    photoHangOverlay.style.width = `${Math.round(boxW)}px`;
    photoHangOverlay.style.height = `${Math.round(boxH)}px`;
  }
}

function clearVideoFrameBounds() {
  const rootStyle = document.documentElement.style;
  rootStyle.removeProperty('--video-frame-left');
  rootStyle.removeProperty('--video-frame-top');
  rootStyle.removeProperty('--video-frame-width');
  rootStyle.removeProperty('--video-frame-height');
  if (photoHangOverlay) {
    photoHangOverlay.style.left = '';
    photoHangOverlay.style.top = '';
    photoHangOverlay.style.width = '';
    photoHangOverlay.style.height = '';
  }
}

function applySavedSeekIfReady() {
  if (!sceneVideo || pendingSeekTime === null) return;
  const duration = Number(sceneVideo.duration);
  if (Number.isFinite(duration) && duration > 0) {
    const safeTime = Math.min(Math.max(0, pendingSeekTime), Math.max(0, duration - 0.1));
    try {
      sceneVideo.currentTime = safeTime;
    } catch (_) {}
    pendingSeekTime = null;
  }
}

function saveVideoProgress(forcePhase) {
  if (!sceneVideo) return;
  const t = Number(sceneVideo.currentTime) || 0;
  const currentSrc = sceneVideo.getAttribute('src') || SCENE_VIDEO_1_SRC;
  const phase = forcePhase || activePhase;
  if (forcePhase || Math.abs(t - lastSavedTime) >= 0.5) {
    lastSavedTime = t;
    persistSceneState({ phase, videoSrc: currentSrc, currentTime: t });
  }
}

if (sceneVideo) {
  sceneVideo.addEventListener('timeupdate', () => {
    updateHangingPhotoVisibility();
    if (
      activePhase === PHASE_SCENE1 ||
      activePhase === PHASE_SCENE2 ||
      activePhase === PHASE_SCENE3 ||
      activePhase === PHASE_SCENE4 ||
      activePhase === PHASE_SCENE5
    ) {
      saveVideoProgress();
    }
  });
  sceneVideo.addEventListener('loadedmetadata', () => {
    applySavedSeekIfReady();
    updateHangingPhotoVisibility();
    syncVideoFrameBounds();
  });
  sceneVideo.addEventListener('resize', syncVideoFrameBounds);
  sceneVideo.addEventListener('seeking', () => {
    updateHangingPhotoVisibility();
    if (
      activePhase === PHASE_SCENE1 ||
      activePhase === PHASE_SCENE2 ||
      activePhase === PHASE_SCENE3 ||
      activePhase === PHASE_SCENE4 ||
      activePhase === PHASE_SCENE5
    ) {
      saveVideoProgress();
    }
  });
  sceneVideo.addEventListener('ended', () => {
    const src = sceneVideo.getAttribute('src') || '';
    if (src.includes(SCENE_VIDEO_1_SRC)) {
      if (photoHangOverlay) photoHangOverlay.hidden = true;
      if (getLetterText()) {
        startBgAndPismoAudio();
      } else {
        openScene2();
      }
    } else if (src.includes(SCENE_VIDEO_2_SRC)) {
      startPersonalGreeting(1, () =>
        openSceneVideo({ autoplay: true, videoSrc: SCENE_VIDEO_3_SRC, startTime: 0, phase: PHASE_SCENE3 })
      );
    } else if (src.includes(SCENE_VIDEO_3_SRC)) {
      startPersonalGreeting(2, () =>
        openSceneVideo({ autoplay: true, videoSrc: SCENE_VIDEO_4_SRC, startTime: 0, phase: PHASE_SCENE4 })
      );
    } else if (src.includes(SCENE_VIDEO_4_SRC)) {
      startPersonalGreeting(3, () =>
        openSceneVideo({ autoplay: true, videoSrc: SCENE_VIDEO_5_SRC, startTime: 0, phase: PHASE_SCENE5 })
      );
    } else if (src.includes(SCENE_VIDEO_5_SRC)) {
      if (getWishText()) {
        startZelanieFlow();
      } else {
        finishGreetingAndReload();
      }
    }
  });
}

window.addEventListener('beforeunload', () => {
  if (sceneStage && !sceneStage.hidden && sceneVideo && activePhase !== PHASE_COMPLETE) {
    if (
      activePhase === PHASE_SCENE1 ||
      activePhase === PHASE_SCENE2 ||
      activePhase === PHASE_SCENE3 ||
      activePhase === PHASE_SCENE4 ||
      activePhase === PHASE_SCENE5
    ) {
      saveVideoProgress(activePhase);
    }
  }
});

window.addEventListener('resize', syncVideoFrameBounds);
document.addEventListener('fullscreenchange', () => {
  const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  if (isFs) persistSceneState({ fullscreenIntent: true });
  requestAnimationFrame(syncVideoFrameBounds);
});
document.addEventListener('webkitfullscreenchange', () => {
  const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  if (isFs) persistSceneState({ fullscreenIntent: true });
  requestAnimationFrame(syncVideoFrameBounds);
});

function requestSceneFullscreen() {
  const target = document.documentElement;
  persistSceneState({ fullscreenIntent: true });
  if (!target || document.fullscreenElement || document.webkitFullscreenElement) return;
  const req = target.requestFullscreen || target.webkitRequestFullscreen || target.msRequestFullscreen;
  if (typeof req === 'function') {
    try {
      const promise = req.call(target);
      if (promise && typeof promise.catch === 'function') promise.catch(() => {});
    } catch (_) {}
  }
}

function openSceneVideo({ autoplay = true, videoSrc = SCENE_VIDEO_1_SRC, startTime = 0, phase = PHASE_SCENE1 } = {}) {
  if (!sceneStage || !sceneVideo) return;
  const targetSrc = videoSrc || SCENE_VIDEO_1_SRC;

  hideLetterOverlay();
  hideSubtitleOverlay();
  stopActiveAudio();

  activePhase = phase;
  sceneVideo.loop = false;
  sceneVideo.controls = false;
  if (sceneVideo.getAttribute('src') !== targetSrc) {
    sceneVideo.src = targetSrc;
  }

  pendingSeekTime = Number.isFinite(Number(startTime)) && Number(startTime) > 0 ? Number(startTime) : 0;
  applySavedSeekIfReady();

  sceneStage.hidden = false;
  document.body.classList.add('scene-active');
  persistSceneState({ phase, videoSrc: targetSrc, currentTime: pendingSeekTime });

  syncVideoFrameBounds();
  requestAnimationFrame(syncVideoFrameBounds);
  refreshScenePhoto();
  if (autoplay) {
    const playPromise = sceneVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {});
  }
}

function openWelcomeModal(profile) {
  if (!welcomeModal || !welcomeText) return;
  welcomeText.textContent = formatWelcomeMessage(profile);
  welcomeModal.hidden = false;
  activePhase = PHASE_WELCOME;
  persistSceneState({ phase: PHASE_WELCOME, videoSrc: SCENE_VIDEO_1_SRC, currentTime: 0 });
}

function closeWelcomeModalAndPlay() {
  markWelcomeSeen();
  if (welcomeModal) welcomeModal.hidden = true;
  requestSceneFullscreen();
  openSceneVideo({ autoplay: true, videoSrc: SCENE_VIDEO_1_SRC, startTime: 0, phase: PHASE_SCENE1 });
}

if (welcomeCloseBtn) {
  welcomeCloseBtn.addEventListener('click', closeWelcomeModalAndPlay);
}

if (welcomeModal) {
  welcomeModal.addEventListener('click', (e) => {
    if (e.target === welcomeModal) closeWelcomeModalAndPlay();
  });
}

function installFullscreenRestoreOnGesture() {
  const handler = () => {
    const state = readSceneState();
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    if (state.fullscreenIntent && !isFs && sceneStage && !sceneStage.hidden && activePhase !== PHASE_COMPLETE) {
      requestSceneFullscreen();
    }
  };
  document.addEventListener('pointerdown', handler, { once: true, passive: true });
}

// --- КНОПКИ ЭКРАНОВ ---
const exportBtn = document.getElementById('export-data-btn');
const uploadBtn = document.getElementById('upload-data-btn');
const uploadLandscapeBtn = document.getElementById('upload-data-btn-landscape');
const uploadInput = document.getElementById('upload-data-input');
const mobileStatus = document.getElementById('gate-status-mobile');
const desktopStatus = document.getElementById('gate-status-desktop');
const landscapeStatus = document.getElementById('gate-status-landscape');
const desktopTitle = document.getElementById('desktop-title');
const landscapeTitle = document.getElementById('landscape-title');
const desktopCard = document.querySelector('.gate-desktop');

function applyDesktopStage(stage, { fileName = '' } = {}) {
  const isReady = stage === PC_STAGE_READY;
  if (uploadBtn) {
    uploadBtn.hidden = isReady;
    uploadBtn.disabled = isReady;
  }
  if (uploadLandscapeBtn) {
    uploadLandscapeBtn.hidden = isReady;
    uploadLandscapeBtn.disabled = isReady;
  }
  if (desktopCard) desktopCard.dataset.stage = stage;
  if (desktopTitle && isReady) desktopTitle.textContent = 'Новогодняя сказка готова';
  if (landscapeTitle && isReady) landscapeTitle.textContent = 'Новогодняя сказка готова';
  const statusText = isReady
    ? 'Этап сохранён в браузере.'
    : (fileName ? `Файл «${fileName}» сохранён.` : '');
  if (desktopStatus) desktopStatus.textContent = statusText;
  if (landscapeStatus) landscapeStatus.textContent = statusText;
}

if (exportBtn) {
  exportBtn.addEventListener('click', async () => {
    exportBtn.disabled = true;
    if (mobileStatus) mobileStatus.textContent = 'Собираем письмо, фото и желание...';
    try {
      const found = await exportGreetingBundle();
      if (mobileStatus) {
        mobileStatus.textContent = found.length
          ? `Выгружено: ${found.join(', ')}.`
          : 'Файл выгружен (сохранённых данных пока не найдено).';
      }
    } catch (_) {
      if (mobileStatus) mobileStatus.textContent = 'Не удалось выгрузить данные.';
    } finally {
      exportBtn.disabled = false;
    }
  });
}

function openBundlePicker() {
  if (getPcStage() === PC_STAGE_READY || !uploadInput) return;
  uploadInput.click();
}

if (uploadBtn && uploadInput) {
  uploadBtn.addEventListener('click', openBundlePicker);
}

if (uploadLandscapeBtn && uploadInput) {
  uploadLandscapeBtn.addEventListener('click', openBundlePicker);
}

if (uploadInput) {
  uploadInput.addEventListener('change', async () => {
    const file = uploadInput.files && uploadInput.files[0];
    if (!file) return;

    const readingText = `Читаем ${file.name}...`;
    if (desktopStatus) desktopStatus.textContent = readingText;
    if (landscapeStatus) landscapeStatus.textContent = readingText;

    try {
      const rawText = await file.text();
      const parsed = JSON.parse(rawText);
      const bundle = normalizeBundle(parsed, null);

      await saveBundleToPcStorage(bundle, file.name);
      safeRemoveLocalStorage(PC_WELCOME_SEEN_KEY);
      safeRemoveLocalStorage(PC_COMPLETE_KEY);
      setPcStage(PC_STAGE_READY);

      const profile = resolveCurrentProfile(bundle);
      applyDesktopStage(PC_STAGE_READY, { fileName: file.name });
      openWelcomeModal(profile);
    } catch (_) {
      const errText = `Не удалось прочитать «${file.name}» — выберите корректный JSON.`;
      if (desktopStatus) desktopStatus.textContent = errText;
      if (landscapeStatus) landscapeStatus.textContent = errText;
    } finally {
      uploadInput.value = '';
    }
  });
}

// Восстанавливаем сохранённый этап ПК / ландшафта, видео и секунду после перезагрузки
(function hydratePcStage() {
  if (safeGetLocalStorage(PC_COMPLETE_KEY) === 'true') {
    activePhase = PHASE_COMPLETE;
    showCompletedModal();
    return;
  }

  const meta = readJsonLocalStorage(PC_BUNDLE_META_KEY);
  const stage = getPcStage();
  const sceneState = readSceneState();
  const profile = resolveCurrentProfile(meta);

  if (stage === PC_STAGE_READY || meta) {
    setPcStage(PC_STAGE_READY);
    applyDesktopStage(PC_STAGE_READY, { fileName: meta?.fileName || '' });

    switch (sceneState.phase) {
      case PHASE_BG_PISMO:
        startBgAndPismoAudio();
        break;
      case PHASE_LETTER_TYPING:
      case PHASE_LETTER_HOLD:
        if (!getLetterText()) {
          openScene2();
        } else {
          playBgVideoLoop();
          startLetterTyping(() => openScene2());
        }
        break;
      case PHASE_SCENE2:
        openSceneVideo({ autoplay: false, videoSrc: SCENE_VIDEO_2_SRC, startTime: sceneState.currentTime, phase: PHASE_SCENE2 });
        break;
      case PHASE_GREETING_1:
        startPersonalGreeting(1, () =>
          openSceneVideo({ autoplay: true, videoSrc: SCENE_VIDEO_3_SRC, startTime: 0, phase: PHASE_SCENE3 })
        );
        break;
      case PHASE_SCENE3:
        openSceneVideo({ autoplay: false, videoSrc: SCENE_VIDEO_3_SRC, startTime: sceneState.currentTime, phase: PHASE_SCENE3 });
        break;
      case PHASE_GREETING_2:
        startPersonalGreeting(2, () =>
          openSceneVideo({ autoplay: true, videoSrc: SCENE_VIDEO_4_SRC, startTime: 0, phase: PHASE_SCENE4 })
        );
        break;
      case PHASE_SCENE4:
        openSceneVideo({ autoplay: false, videoSrc: SCENE_VIDEO_4_SRC, startTime: sceneState.currentTime, phase: PHASE_SCENE4 });
        break;
      case PHASE_GREETING_3:
        startPersonalGreeting(3, () =>
          openSceneVideo({ autoplay: true, videoSrc: SCENE_VIDEO_5_SRC, startTime: 0, phase: PHASE_SCENE5 })
        );
        break;
      case PHASE_SCENE5:
        openSceneVideo({ autoplay: false, videoSrc: SCENE_VIDEO_5_SRC, startTime: sceneState.currentTime, phase: PHASE_SCENE5 });
        break;
      case PHASE_ZELANIE_AUDIO:
        startZelanieFlow();
        break;
      case PHASE_ZELANIE_TEXT: {
        const wishText = getWishText();
        if (!wishText) {
          finishGreetingAndReload();
          break;
        }
        playBgVideoLoop();
        activePhase = PHASE_ZELANIE_TEXT;
        const wordCount = Math.max(1, wishText.split(/\s+/).filter(Boolean).length);
        showInstantTextOverlay(wishText);
        holdTimerId = window.setTimeout(() => {
          hideSubtitleOverlay();
          startZelanie2Audio();
        }, wordCount * WISH_SECOND_PER_WORD_MS);
        break;
      }
      case PHASE_ZELANIE_2:
        startZelanie2Audio();
        break;
      case PHASE_SCENE1:
        openSceneVideo({ autoplay: false, videoSrc: SCENE_VIDEO_1_SRC, startTime: sceneState.currentTime, phase: PHASE_SCENE1 });
        break;
      default:
        if (hasSeenWelcome()) {
          openSceneVideo({ autoplay: false, videoSrc: SCENE_VIDEO_1_SRC, startTime: sceneState.currentTime, phase: PHASE_SCENE1 });
        } else {
          openWelcomeModal(profile);
        }
        break;
    }

    if (sceneState.fullscreenIntent) {
      installFullscreenRestoreOnGesture();
    }
  } else {
    persistSceneState({ phase: PHASE_UPLOAD, videoSrc: SCENE_VIDEO_1_SRC, currentTime: 0 });
    clearVideoFrameBounds();
  }
  refreshScenePhoto();
})();

// --- СНЕГ ---
const canvas = document.getElementById('snow');
const ctx = canvas ? canvas.getContext('2d') : null;
let width, height, flakes;

function resize() {
  if (!canvas || !ctx) return;
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function createFlakes(count) {
  if (!canvas || !ctx) return;
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2 + 0.8,
    speed: Math.random() * 0.8 + 0.3,
    drift: Math.random() * 0.6 - 0.3,
    alpha: Math.random() * 0.6 + 0.3,
  }));
}

function draw() {
  if (!canvas || !ctx || !flakes) return;
  ctx.clearRect(0, 0, width, height);
  for (const f of flakes) {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200, 220, 255, ${f.alpha})`;
    ctx.fill();
    f.y += f.speed;
    f.x += f.drift;
    if (f.y > height) { f.y = -5; f.x = Math.random() * width; }
    if (f.x > width) f.x = 0;
    if (f.x < 0) f.x = width;
  }
  requestAnimationFrame(draw);
}

if (canvas && ctx) {
  window.addEventListener('resize', () => {
    resize();
    createFlakes(80);
  });
  resize();
  createFlakes(80);
  draw();
}