import { useState, useRef, useEffect, useCallback } from 'react';
import { initialForm, validateField, validateAllFields } from '@/lib/utils/contactFormUtils';
import { siteConfig } from '../lib/data';
import { toast } from 'sonner';

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FormType = typeof initialForm;
type ErrorsType = Partial<Record<keyof FormType, string>>;
type FocusedType = Partial<Record<keyof FormType, boolean>>;

export default function BookDemoModal({ isOpen, onClose }: BookDemoModalProps) {
  const [form, setForm] = useState<FormType>(initialForm);
  const [errors, setErrors] = useState<ErrorsType>({});
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [focused, setFocused] = useState<FocusedType>({});
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (isOpen) {
      setForm(initialForm);
      setErrors({});
      setFocused({});
      setErrorMsg('');
      setSuccess(false);
      if (formRef.current) formRef.current.reset();
    }
  }, [isOpen]);

  const handleFocus = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFocused(f => ({ ...f, [e.target.name]: true }));
  }, []);

  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFocused(f => ({ ...f, [name]: !!value }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  }, []);

  const validateAll = useCallback(() => {
    const newErrors = validateAllFields(form);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [form]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!validateAll()) {
      setErrorMsg('Please fill in all required fields correctly');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        first_name: form.firstName,
        last_name: form.lastName,
        phone: form.mobile,
        language: form.language,
        message: form.message,
        type: 'demo',
      };
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.success) {
        toast.success('Thank you! Your demo is booked. We will contact you soon.');
        setForm(initialForm);
        setFocused({});
        setSuccess(true);
        if (formRef.current) formRef.current.reset();
      } else {
        setErrorMsg(result.error || 'Error saving booking. Please try again.');
      }
    } catch (error: any) {
      setErrorMsg(error?.message || 'Error sending booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }, [form, validateAll]);

  if (!isOpen) return null;

  return (
    <div style={{position:'fixed',top:0,left:0,width:'100vw',height:'100vh',background:'rgba(0,0,0,0.2)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:99999}}>
      <div style={{background:'#fff',padding:'2rem 1.5rem',borderRadius:10,minWidth:260,maxWidth:420,boxShadow:'0 4px 16px rgba(0,0,0,0.12)',textAlign:'center',position:'relative'}}>
        <button onClick={onClose} style={{position:'absolute',top:8,right:12,border:'none',background:'none',fontSize:22,cursor:'pointer'}}>&times;</button>
        <h3 style={{marginBottom:'1.2rem'}}>Book a Demo</h3>
        {success ? (
          <div>
            <p>Thank you!<br/>We will contact you soon.</p>
            <button onClick={onClose} style={{marginTop:16,padding:'0.5rem 1.2rem',borderRadius:6,border:'none',background:'#0070f3',color:'#fff',fontWeight:500,cursor:'pointer'}}>Close</button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit} noValidate>
            <div style={{display:'flex',gap:8,marginBottom:8}}>
              <input
                type="text"
                id="firstName"
                name="firstName"
                required
                pattern="[A-Za-z ]{2,50}"
                placeholder="First Name *"
                value={form.firstName}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                style={{flex:1,minWidth:0,padding:'0.5rem',borderRadius:6,border:'1px solid #ccc',fontSize:15}}
              />
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                style={{flex:1,minWidth:0,padding:'0.5rem',borderRadius:6,border:'1px solid #ccc',fontSize:15}}
              />
            </div>
            <div style={{display:'flex',gap:8,marginBottom:8}}>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                required
                placeholder="Mobile No *"
                value={form.mobile}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                style={{flex:1,minWidth:0,padding:'0.5rem',borderRadius:6,border:'1px solid #ccc',fontSize:15}}
              />
            </div>
            <div style={{marginBottom:8}}>
              <select
                id="language"
                name="language"
                value={form.language}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                style={{width:'100%',padding:'0.5rem',borderRadius:6,border:'1px solid #ccc',fontSize:15}}
              >
                <option value="">Select Language</option>
                <option value="en">English</option>
                <optgroup label="Indian Languages">
                  {siteConfig.languages.filter(lang => lang.code !== 'en').map(lang => (
                    <option key={lang.code} value={lang.code}>{lang.name}</option>
                  ))}
                </optgroup>
              </select>
            </div>
            <div style={{marginBottom:8}}>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Message"
                value={form.message}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                style={{width:'100%',padding:'0.5rem',borderRadius:6,border:'1px solid #ccc',fontSize:15}}
              />
            </div>
            {errorMsg && <div style={{color:'#d32f2f',fontSize:13,marginBottom:8}}>{errorMsg}</div>}
            <button type="submit" disabled={submitting} style={{width:'100%',padding:'0.5rem',borderRadius:6,border:'none',background:'#0070f3',color:'#fff',fontWeight:500,fontSize:16,cursor:'pointer'}}>
              {submitting ? 'Booking...' : 'Book Demo'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
} 