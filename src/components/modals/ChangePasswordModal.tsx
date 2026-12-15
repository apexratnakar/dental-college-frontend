import { useState } from 'react';
import { KeyRound, X } from 'lucide-react';
import { authApi } from '../../services/api';
import { getErrorMessage } from '../../types';

/** Lets any signed-in user change their own password. Signs out afterwards,
 *  because the API ends all sessions when the password changes. */
export function ChangePasswordModal({ onClose, onChanged }: { onClose: () => void; onChanged: () => void }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (next !== confirm) { setError('The new passwords do not match.'); return; }
    setBusy(true);
    try {
      await authApi.changePassword(current, next, confirm);
      setDone(true);
      setTimeout(onChanged, 1500);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={submit} className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <KeyRound className="h-4 w-4 text-primary-600" /> Change password
          </h2>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close"><X className="h-4 w-4" /></button>
        </div>
        {done ? (
          <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">Password changed. Signing you out — sign in with the new password.</p>
        ) : (
          <>
            <label className="block text-sm text-slate-700">Current password
              <input type="password" autoComplete="current-password" required value={current} onChange={(e) => setCurrent(e.target.value)} className="input-field mt-1 w-full" />
            </label>
            <label className="block text-sm text-slate-700">New password
              <input type="password" autoComplete="new-password" required minLength={8} value={next} onChange={(e) => setNext(e.target.value)} className="input-field mt-1 w-full" />
            </label>
            <label className="block text-sm text-slate-700">Confirm new password
              <input type="password" autoComplete="new-password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="input-field mt-1 w-full" />
            </label>
            <p className="text-xs text-slate-500">At least 8 characters, with an upper-case letter, a lower-case letter and a number.</p>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="flex justify-end gap-2 pt-1">
              <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
              <button type="submit" disabled={busy} className="btn-primary">{busy ? 'Saving…' : 'Change password'}</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
