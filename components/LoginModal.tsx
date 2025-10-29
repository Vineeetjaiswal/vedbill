import React, { useEffect, useRef, useState } from 'react';
import { countries } from '@/lib/data';
import axios from 'axios';
import { useMachineId } from '@/hooks/use-machine-id';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { safePhoneNo } from '@/lib/utils';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  resolve: (value: any) => void;
  onLogin?: () => void; // Accept onLogin for modal system
}

const initialState = {
  phone: '',
  country: countries[0].code,
  dialCode: countries[0].dialCode,
  otp: '',
  otpSent: false,
  phoneVerified: false,
  error: '',
};

const validatePhone = (phone: string) => /^\d{7,15}$/.test(phone);

const LoginModal: React.FC<LoginModalProps> = (props) => {
  const { isOpen, onClose, resolve, onLogin } = props;
  const [state, setState] = useState(initialState);
  const [sessionId, setSessionId] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const machine_id = useMachineId();
  const router = useRouter();
  const modalRef = useRef<HTMLDivElement>(null);

  // Debug: log props and state
  console.log('LoginModal rendered', { isOpen, onClose, resolve, onLogin, state }); // modal, not model

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);


  // TEMP: Remove isOpen check for debugging (modal)
  // if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'country') {
      const found = countries.find(c => c.code === value);
      setState((s) => ({ ...s, country: value, dialCode: found ? found.dialCode : '', error: '' }));
    } else {
      setState((s) => ({ ...s, [name]: value, error: '' }));
    }
  };

  const handleSendOtp = async () => {
    if (!validatePhone(state.phone)) {
      setState((s) => ({ ...s, error: 'Invalid phone number.' }));
      return;
    }
    setLoading(true);
    setState((s) => ({ ...s, error: '' }));
    try {
      const res = await axios.post(`/api/otp/send`, {
        phone: `${state.dialCode} ${state.phone}`,
      });
      setSessionId(res.data.session_id);
      setState((s) => ({ ...s, otpSent: true, error: '' }));
      toast.success('OTP sent successfully!');
    } catch (err: any) {
      setState((s) => ({ ...s, error: err?.response?.data?.detail || 'Failed to send OTP.' }));
      toast.error(err?.response?.data?.detail || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (state.otp.length < 4) {
      setState((s) => ({ ...s, error: 'Invalid OTP.' }));
      toast.error('Invalid OTP.');
      return;
    }
    setLoading(true);
    setState((s) => ({ ...s, error: '' }));
    try {
      const res = await axios.post(`/api/otp/verify`, {
        session_id: sessionId,
        otp: state.otp,
        phone: safePhoneNo(state.phone),
        machine_id,
        force_replace: true,
      });
      setState((s) => ({ ...s, phoneVerified: true, error: '' }));
      // Store user info in localStorage
      localStorage.setItem('customer_id', res.data.customer_id);
      localStorage.setItem('phone', res.data.phone);
      toast.success('Login successful!');
      if (onLogin) onLogin(); // Call onLogin callback if provided
      setTimeout(() => {
        onClose();
      }, 500);
    } catch (err: any) {
      setState((s) => ({ ...s, error: err?.response?.data?.detail || 'Failed to verify OTP.' }));
      toast.error(err?.response?.data?.detail || 'Failed to verify OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.phone.trim()) {
      setState((s) => ({ ...s, error: 'Phone is required.' }));
      toast.error('Phone is required.');
      return;
    }
    if (!state.phoneVerified) {
      setState((s) => ({ ...s, error: 'Please verify your phone number.' }));
      toast.error('Please verify your phone number.');
      return;
    }
    resolve({
      phone: state.dialCode + ' ' + state.phone,
      session_id: sessionId,
      machine_id,
    });
    onClose();
  };

  const handleChangePhone = () => {
    setState((s) => ({ ...s, otpSent: false, phoneVerified: false, otp: '', error: '' }));
    setSessionId('');
  };

  // Fallback UI if props are missing
  if (!onClose || !resolve) {
    return <div style={{color:'red',padding:'2rem'}}>LoginModal: Missing required props (modal)</div>;
  }

  return (
    <div className="modal-backdrop" ref={modalRef}>
      <div className="login-modal" role="dialog" aria-modal="true" tabIndex={-1}>
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Phone*:<br />
            <div className="phone-row">
              <select name="country" value={state.country} onChange={handleChange} disabled={state.otpSent || loading}>
                {countries.map((country) => (
                  <option key={country.code} value={country.code}>{country.name} ({country.dialCode})</option>
                ))}
              </select>
              <input
                name="phone"
                value={state.phone}
                onChange={handleChange}
                disabled={state.otpSent || loading}
                required
                placeholder="Phone number"
              />
            </div>
            {!state.otpSent && (
              <button type="button" onClick={handleSendOtp} disabled={loading} className="btn btn-primary">
                {loading ? 'Sending OTP...' : 'Send OTP'}
              </button>
            )}
            {state.otpSent && !state.phoneVerified && (
              <>
                <input
                  name="otp"
                  value={state.otp}
                  onChange={handleChange}
                  placeholder="Enter OTP"
                  disabled={loading}
                />
                <button type="button" onClick={handleVerifyOtp} disabled={loading} className="btn btn-primary">
                  {loading ? 'Verifying...' : 'Verify OTP'}
                </button>
                <button type="button" onClick={handleChangePhone} disabled={loading} className="btn btn-secondary">Change Phone</button>
              </>
            )}
            {state.phoneVerified && <span className="verified">✅ Verified</span>}
          </label>
          <br />
          {state.error && <div className="error">{state.error}</div>}
          <div className="modal-actions">
            <button type="submit" disabled={loading} className="btn btn-primary">Login</button>
            <button type="button" onClick={onClose} disabled={loading} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
      <style jsx>{`
        .modal-backdrop {
          position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
          background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;
          z-index: 99999;
        }
        .login-modal {
          background: #fff;
          padding: 2rem 1.5rem;
          border-radius: 12px;
          width: 100%;
          max-width: 400px;
          min-width: 280px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.25);
          display: flex;
          flex-direction: column;
          gap: 1rem;
          animation: modalIn 0.2s cubic-bezier(0.4,0,0.2,1);
        }
        @keyframes modalIn {
          from { transform: translateY(40px) scale(0.98); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
        .login-modal h2 {
          margin: 0 0 1rem 0;
          font-size: 1.5rem;
          text-align: center;
        }
        .login-modal form {
          display: flex;
          flex-direction: column;
        }
        .login-modal label {
          font-weight: 500;
          display: flex;
          flex-direction: column;
        }
        .login-modal input, .login-modal select {
          padding: 0.5rem 0.75rem;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 1rem;
          margin-top: 0.25rem;
          outline: none;
          transition: border 0.2s;
        }
        .login-modal input:focus, .login-modal select:focus {
          border-color: #0070f3;
        }
        .login-modal .btn {
          padding: 0.5rem 1.2rem;
          border-radius: 6px;
          border: none;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          margin-right: 0.5rem;
          margin-top: 0.5rem;
          transition: background 0.2s, color 0.2s;
        }
        .login-modal .btn-primary {
          background: #0070f3;
          color: #fff;
        }
        .login-modal .btn-primary:disabled {
          background: #b3d4fc;
          color: #fff;
          cursor: not-allowed;
        }
        .login-modal .btn-secondary {
          background: #f3f3f3;
          color: #333;
        }
        .login-modal .btn-secondary:disabled {
          background: #eee;
          color: #aaa;
          cursor: not-allowed;
        }
        .login-modal .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.5rem;
          margin-top: 1rem;
        }
        .login-modal .error {
          color: #d32f2f;
          background: #fff0f0;
          border: 1px solid #f8bcbc;
          border-radius: 5px;
          padding: 0.5rem 0.75rem;
          margin-top: 0.5rem;
          font-size: 0.97rem;
        }
        .login-modal .verified {
          color: #388e3c;
          font-weight: 600;
          margin-left: 0.5rem;
        }
        .phone-row {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        .phone-row select {
          min-width: 60px;
          flex: 0 0 35%;
        }
        .phone-row input {
          flex: 1 1 65%;
        }
        @media (max-width: 480px) {
          .login-modal {
            max-width: 98vw;
            min-width: unset;
            padding: 1rem 0.5rem;
          }
          .phone-row {
            flex-direction: column;
            gap: 0.25rem;
          }
          .phone-row select, .phone-row input {
            width: 100%;
            min-width: unset;
            flex: unset;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginModal; 