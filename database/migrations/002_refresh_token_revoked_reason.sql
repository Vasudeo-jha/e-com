-- Why a refresh token was revoked. The API needs to tell a normal rotation
-- (a harmless race between two tabs) apart from a forced revocation such as
-- logout or detected token theft.
ALTER TABLE refresh_tokens
  ADD COLUMN revoked_reason VARCHAR(20)
    CHECK (revoked_reason IN ('ROTATED', 'LOGOUT', 'REUSE_DETECTED', 'BLOCKED'));

-- Tokens revoked before this migration: reason unknown, treat as forced.
UPDATE refresh_tokens SET revoked_reason = 'LOGOUT'
WHERE revoked_at IS NOT NULL AND revoked_reason IS NULL;

ALTER TABLE refresh_tokens
  ADD CONSTRAINT refresh_tokens_revoked_reason_chk
    CHECK ((revoked_at IS NULL) = (revoked_reason IS NULL));
