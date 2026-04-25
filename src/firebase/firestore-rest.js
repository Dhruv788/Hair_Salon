// src/firebase/firestore-rest.js
// Direct Firestore REST API — works without Firebase Auth domain authorization.
// Uses the open security rules (allow create/read: if true).

const PROJECT_ID = import.meta.env.VITE_FIREBASE_PROJECT_ID;
const API_KEY    = import.meta.env.VITE_FIREBASE_API_KEY;
const BASE_URL   = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;
const KEY_PARAM  = `?key=${API_KEY}`;

// Convert a plain JS value to Firestore REST format
function toFirestoreValue(val) {
  if (val === null || val === undefined) return { nullValue: null };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number')  return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  if (typeof val === 'string')  return { stringValue: val };
  if (Array.isArray(val))       return { arrayValue: { values: val.map(toFirestoreValue) } };
  if (typeof val === 'object')  return { mapValue: { fields: objToFields(val) } };
  return { stringValue: String(val) };
}

function objToFields(obj) {
  const fields = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) fields[k] = toFirestoreValue(v);
  }
  return fields;
}

// Convert Firestore REST value back to plain JS
function fromFirestoreValue(val) {
  if (!val) return null;
  if ('nullValue'    in val) return null;
  if ('booleanValue' in val) return val.booleanValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue'  in val) return val.doubleValue;
  if ('stringValue'  in val) return val.stringValue;
  if ('arrayValue'   in val) return (val.arrayValue.values || []).map(fromFirestoreValue);
  if ('mapValue'     in val) return fieldsToObj(val.mapValue.fields || {});
  return null;
}

function fieldsToObj(fields) {
  const obj = {};
  for (const [k, v] of Object.entries(fields)) {
    obj[k] = fromFirestoreValue(v);
  }
  return obj;
}

function docToObj(doc) {
  const id = doc.name.split('/').pop();
  return { id, ...fieldsToObj(doc.fields || {}) };
}

// ── Public API ─────────────────────────────────────────────────────────────

/** Add a document to a collection. Returns the doc with its id. */
export async function addDocument(collectionName, data) {
  const res = await fetch(`${BASE_URL}/${collectionName}${KEY_PARAM}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: objToFields(data) }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error?.message || 'Firestore write failed');
  }
  const doc = await res.json();
  return docToObj(doc);
}

/** Query documents where field == value. Returns array of docs. */
export async function queryDocuments(collectionName, field, value) {
  const body = {
    structuredQuery: {
      from: [{ collectionId: collectionName }],
      where: {
        fieldFilter: {
          field: { fieldPath: field },
          op: 'EQUAL',
          value: toFirestoreValue(value),
        },
      },
      orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }],
    },
  };

  const res = await fetch(`${BASE_URL}:runQuery${KEY_PARAM}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Firestore query failed');
  const results = await res.json();
  return results
    .filter(r => r.document)
    .map(r => docToObj(r.document));
}

/** Get all documents in a collection, sorted by createdAt desc. */
export async function getAllDocuments(collectionName) {
  const body = {
    structuredQuery: {
      from: [{ collectionId: collectionName }],
      orderBy: [{ field: { fieldPath: 'createdAt' }, direction: 'DESCENDING' }],
    },
  };

  const res = await fetch(`${BASE_URL}:runQuery${KEY_PARAM}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Firestore fetch failed');
  const results = await res.json();
  return results
    .filter(r => r.document)
    .map(r => docToObj(r.document));
}
