-- SQLite schema for the Lattice secure chat backend.
-- Keep private keys and plaintext message content on client devices.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS devices (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    label TEXT,
    identity_public_key BLOB NOT NULL,
    pq_identity_public_key BLOB NOT NULL,
    registration_id INTEGER NOT NULL CHECK (registration_id >= 0),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    revoked_at TEXT
);
CREATE INDEX IF NOT EXISTS devices_active_user_idx ON devices(user_id) WHERE revoked_at IS NULL;

CREATE TABLE IF NOT EXISTS device_prekeys (
    id TEXT PRIMARY KEY,
    device_id TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    key_kind TEXT NOT NULL CHECK (key_kind IN ('signed', 'one_time')),
    algorithm TEXT NOT NULL,
    public_key BLOB NOT NULL,
    signature BLOB,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    consumed_at TEXT,
    expires_at TEXT,
    CHECK (key_kind <> 'signed' OR signature IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS device_prekeys_available_idx
    ON device_prekeys(device_id, key_kind, created_at) WHERE consumed_at IS NULL;

CREATE TABLE IF NOT EXISTS conversations (
    id TEXT PRIMARY KEY,
    conversation_type TEXT NOT NULL CHECK (conversation_type IN ('direct', 'group')),
    created_by INTEGER NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    archived_at TEXT
);

CREATE TABLE IF NOT EXISTS conversation_members (
    conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'member')),
    joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    left_at TEXT,
    PRIMARY KEY (conversation_id, user_id)
);
CREATE INDEX IF NOT EXISTS conversation_members_user_idx
    ON conversation_members(user_id, conversation_id) WHERE left_at IS NULL;

CREATE TABLE IF NOT EXISTS messages (
    id TEXT PRIMARY KEY,
    conversation_id TEXT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
    sender_device_id TEXT NOT NULL REFERENCES devices(id) ON DELETE RESTRICT,
    client_message_id TEXT NOT NULL,
    message_type TEXT NOT NULL DEFAULT 'text' CHECK (message_type IN ('text', 'attachment', 'system')),
    ciphertext BLOB NOT NULL,
    algorithm TEXT NOT NULL,
    protocol_version INTEGER NOT NULL CHECK (protocol_version > 0),
    sent_at TEXT NOT NULL,
    server_received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    expires_at TEXT,
    UNIQUE (sender_device_id, client_message_id)
);
CREATE INDEX IF NOT EXISTS messages_conversation_timeline_idx
    ON messages(conversation_id, sent_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS message_key_envelopes (
    message_id TEXT NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
    recipient_device_id TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    algorithm TEXT NOT NULL,
    envelope BLOB NOT NULL,
    PRIMARY KEY (message_id, recipient_device_id)
);
CREATE INDEX IF NOT EXISTS message_key_envelopes_device_idx
    ON message_key_envelopes(recipient_device_id, message_id);

CREATE TABLE IF NOT EXISTS message_receipts (
    message_id TEXT NOT NULL REFERENCES messages(id) ON DELETE CASCADE,
    device_id TEXT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    delivered_at TEXT,
    read_at TEXT,
    PRIMARY KEY (message_id, device_id),
    CHECK (read_at IS NULL OR delivered_at IS NOT NULL)
);

CREATE TABLE IF NOT EXISTS attachments (
    id TEXT PRIMARY KEY,
    message_id TEXT NOT NULL UNIQUE REFERENCES messages(id) ON DELETE CASCADE,
    storage_key TEXT NOT NULL UNIQUE,
    ciphertext_size INTEGER NOT NULL CHECK (ciphertext_size >= 0),
    content_hash BLOB NOT NULL,
    encrypted_metadata BLOB,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
