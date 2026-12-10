function uint8ToBase64Url(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToUint8(b64url) {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
  const binary = atob(b64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export function buildCompactProgressSnapshot(state) {
  return {
    v: 1,
    updatedAt: state.updatedAt || Date.now(),
    profile: state.profile,
    schedule: state.schedule,
    attendance: state.attendance || {},
    examHistory: (state.examHistory || []).slice(-30),
    completedLessons: state.completedLessons || [],
    masteredCards: state.masteredCards || [],
    srsProgress: state.srsProgress || {},
    customWords: (state.customWords || []).slice(0, 60),
    solvedPuzzles: state.solvedPuzzles || [],
    completedReaders: state.completedReaders || [],
    goals: state.goals || [],
    peers: state.peers || [],
    lastStudy: state.lastStudy || null
  };
}

export async function encodeStateToSyncToken(state, compact = false) {
  const payload = compact ? buildCompactProgressSnapshot(state) : { ...state, updatedAt: state.updatedAt || Date.now() };
  const jsonStr = JSON.stringify(payload);
  const rawBytes = new TextEncoder().encode(jsonStr);

  if (typeof CompressionStream !== 'undefined') {
    try {
      const cs = new CompressionStream('gzip');
      const writer = cs.writable.getWriter();
      writer.write(rawBytes);
      writer.close();
      const compressedBuf = await new Response(cs.readable).arrayBuffer();
      return `g.${uint8ToBase64Url(new Uint8Array(compressedBuf))}`;
    } catch {
      // fallback to plain base64url
    }
  }
  return `j.${uint8ToBase64Url(rawBytes)}`;
}

export async function decodeSyncToken(rawInput) {
  let token = String(rawInput || '').trim();
  if (!token) return null;

  // Extract token if full URL was pasted
  const hashMatch = token.match(/#sync=([A-Za-z0-9._-]+)/);
  if (hashMatch) {
    token = hashMatch[1];
  } else if (token.startsWith('sync=')) {
    token = token.slice(5);
  }

  try {
    if (token.startsWith('g.') && typeof DecompressionStream !== 'undefined') {
      const bytes = base64UrlToUint8(token.slice(2));
      const ds = new DecompressionStream('gzip');
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const plainBuf = await new Response(ds.readable).arrayBuffer();
      const text = new TextDecoder().decode(plainBuf);
      return JSON.parse(text);
    }
    if (token.startsWith('j.')) {
      const bytes = base64UrlToUint8(token.slice(2));
      const text = new TextDecoder().decode(bytes);
      return JSON.parse(text);
    }
    // Raw JSON fallback
    if (token.startsWith('{')) {
      return JSON.parse(token);
    }
  } catch {
    return null;
  }
  return null;
}

function unionStrings(a = [], b = []) {
  return Array.from(new Set([...a, ...b]));
}

function mergeById(localArr = [], incomingArr = []) {
  const map = new Map();
  for (const item of localArr) {
    if (item && item.id) map.set(item.id, item);
  }
  for (const item of incomingArr) {
    if (item && item.id) map.set(item.id, item);
  }
  return Array.from(map.values());
}

/**
 * Non-destructive smart merge so Computer + Phone progress NEVER overwrite each other!
 */
export function mergeAppStates(localState, incoming) {
  if (!incoming || typeof incoming !== 'object') return localState;

  const localTs = Number(localState.updatedAt || 0);
  const incTs = Number(incoming.updatedAt || 0);
  const incomingIsNewer = incTs >= localTs;

  // Merge attendance day-by-day (keep richer study minutes or present check-in)
  const mergedAttendance = { ...(localState.attendance || {}) };
  for (const [dateKey, rec] of Object.entries(incoming.attendance || {})) {
    const existing = mergedAttendance[dateKey];
    if (!existing) {
      mergedAttendance[dateKey] = rec;
    } else {
      const existingMins = Number(existing.minutesStudied || 0);
      const incMins = Number(rec.minutesStudied || 0);
      if (
        incMins > existingMins ||
        (existing.status === 'absent' && rec.status !== 'absent')
      ) {
        mergedAttendance[dateKey] = rec;
      }
    }
  }

  // Merge SRS card-by-card (keep higher review count)
  const mergedSrs = { ...(localState.srsProgress || {}) };
  for (const [cardId, prog] of Object.entries(incoming.srsProgress || {})) {
    const existing = mergedSrs[cardId];
    if (!existing || (prog.reviews || 0) >= (existing.reviews || 0)) {
      mergedSrs[cardId] = prog;
    }
  }

  // Pick newest lastStudy checkpoint
  const localLastTs = Number(localState.lastStudy?.updatedAt || 0);
  const incLastTs = Number(incoming.lastStudy?.updatedAt || 0);
  const newestLastStudy = incLastTs >= localLastTs ? incoming.lastStudy || localState.lastStudy : localState.lastStudy;

  return {
    ...localState,
    updatedAt: Math.max(localTs, incTs, Date.now()),
    profile: incomingIsNewer && incoming.profile ? { ...localState.profile, ...incoming.profile } : localState.profile,
    schedule: incomingIsNewer && incoming.schedule ? incoming.schedule : localState.schedule,
    attendance: mergedAttendance,
    examHistory: mergeById(localState.examHistory, incoming.examHistory),
    mistakeBank: incoming.mistakeBank
      ? mergeById(localState.mistakeBank, incoming.mistakeBank)
      : localState.mistakeBank,
    peers: incoming.peers ? mergeById(localState.peers, incoming.peers) : localState.peers,
    goals: incoming.goals ? mergeById(localState.goals, incoming.goals) : localState.goals,
    printableDocs: incoming.printableDocs
      ? mergeById(localState.printableDocs, incoming.printableDocs)
      : localState.printableDocs,
    completedLessons: unionStrings(localState.completedLessons, incoming.completedLessons),
    masteredCards: unionStrings(localState.masteredCards, incoming.masteredCards),
    solvedPuzzles: unionStrings(localState.solvedPuzzles, incoming.solvedPuzzles),
    completedReaders: unionStrings(localState.completedReaders, incoming.completedReaders),
    srsProgress: mergedSrs,
    customWords: mergeById(localState.customWords, incoming.customWords),
    writingJournal: incoming.writingJournal
      ? mergeById(localState.writingJournal, incoming.writingJournal)
      : localState.writingJournal,
    lastStudy: newestLastStudy
  };
}
