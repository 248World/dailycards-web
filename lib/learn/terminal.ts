// Pure helpers for the guided terminal. No commands are ever executed: a command is only compared with the
// accepted patterns of the current step, so this is safe to run on the server.

export const MAX_COMMAND = 200;
export const norm = (s: string) => s.trim().replace(/\s+/g, ' ');

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** `*` matches one word (no spaces), `**` matches anything non-empty. Everything else must match exactly. */
function toRegex(pattern: string): RegExp {
  const body = norm(pattern).split('**').map((part) => part.split('*').map(esc).join('\\S+')).join('.+');
  return new RegExp(`^${body}$`);
}

export function matchCommand(input: string, accept: string[]): boolean {
  const cmd = norm(String(input ?? ''));
  if (!cmd || cmd.length > MAX_COMMAND) return false;
  return accept.some((p) => toRegex(p).test(cmd));
}
