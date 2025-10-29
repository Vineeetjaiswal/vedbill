'use client';
import { useState, useRef, useEffect, useCallback } from 'react';
import { Send } from 'lucide-react';
import { initialForm, validateField, validateAllFields } from '@/lib/utils/contactFormUtils';
import { siteConfig } from '../lib/data';
import { toast } from 'sonner';

// Types for state
type FormType = typeof initialForm;
type ErrorsType = Partial<Record<keyof FormType, string>>;
type FocusedType = Partial<Record<keyof FormType, boolean>>;

export default function ContactForm() {
  const [form, setForm] = useState<FormType>(initialForm);
  const [errors, setErrors] = useState<ErrorsType>({});
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [focused, setFocused] = useState<FocusedType>({});
  const formRef = useRef<HTMLFormElement>(null);
  const popupTimeout = useRef<NodeJS.Timeout | null>(null);

  // Handlers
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

  // Validate all fields and update errors
  const validateAll = useCallback(() => {
    const newErrors = validateAllFields(form);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [form]);

  // Form submit handler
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
        email: form.email,
        phone: form.mobile,
        language: form.language,
        message: form.message
      };
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.success) {
        toast.success('Thank you for contacting us! We will get back to you within 2 hours.');
        setForm(initialForm);
        setFocused({});
        if (formRef.current) formRef.current.reset();
      } else {
        setErrorMsg(result.error || 'Error saving contact. Please try again.');
      }
    } catch (error: any) {
      console.log(error)
      setErrorMsg(error?.message || 'Error sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }, [form, validateAll]);

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className={`input-group${focused.firstName ? ' focused' : ''}`}> 
            <input
              type="text"
              id="firstName"
              name="firstName"
              required
              pattern="[A-Za-z ]{2,50}"
              placeholder=" "
              value={form.firstName}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <label htmlFor="firstName">First Name *</label>
            {errors.firstName && <span className="validation-message">{errors.firstName}</span>}
          </div>
          <div className={`input-group${focused.lastName ? ' focused' : ''}`}> 
            <input
              type="text"
              id="lastName"
              name="lastName"
              placeholder=" "
              value={form.lastName}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <label htmlFor="lastName">Last Name</label>
          </div>
        </div>
        <div className="form-row">
          <div className={`input-group${focused.mobile ? ' focused' : ''}`}> 
            <input
              type="tel"
              id="mobile"
              name="mobile"
              required
              placeholder=" "
              value={form.mobile}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <label htmlFor="mobile">Mobile No *</label>
            {errors.mobile && <span className="validation-message">{errors.mobile}</span>}
          </div>
          <div className={`input-group${focused.email ? ' focused' : ''}`}> 
            <input
              type="email"
              id="email"
              name="email"
              placeholder=" "
              value={form.email}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
            />
            <label htmlFor="email">Email ID</label>
            {errors.email && <span className="validation-message">{errors.email}</span>}
          </div>
        </div>
        <div className="form-row">
          <div className={`input-group${focused.language ? ' focused' : ''}`}> 
            <select
              id="language"
              name="language"
              value={form.language}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
            >
              <option value="">Select Language</option>
              <option value="en">English</option>
              <optgroup label="Indian Languages">
                {siteConfig.languages
                  .filter(lang => lang.code !== 'en')
                  .map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
              </optgroup>
            </select>
            <label htmlFor="language">Preferred Language</label>
            {errors.language && <span className="validation-message">{errors.language}</span>}
          </div>
        </div>
        <div className={`input-group${focused.message ? ' focused' : ''}`}>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder=" "
            value={form.message}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          <label htmlFor="message">Message</label>
        </div>
        <div id="formMessages">
          {errorMsg && <div className="error-message">{errorMsg}</div>}
        </div>
        <div className="button-container">
          <button type="submit" className="submit-btn" id="submitButton" disabled={submitting}>
            Send Message <Send size={18} style={{ verticalAlign: 'middle' }} />
          </button>
        </div>
      </form>
    </>
  );
} 