export const initialForm = {
  firstName: '',
  lastName: '',
  mobile: '',
  email: '',
  language: '',
  message: ''
};

export function validateField(name: string, value: string) {
  if (name === 'firstName') {
    if (!value.trim()) return 'This field is required';
    if (!/^[A-Za-z ]{2,50}$/.test(value.trim())) return 'Please enter a valid name (2-50 characters, letters only)';
  }
  if (name === 'mobile') {
    if (!value.trim()) return 'This field is required';
    if (!/^\d{8,15}$/.test(value.trim())) return 'Please enter a valid mobile number (8-15 digits)';
  }
  if (name === 'email' && value.trim()) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value.trim())) return 'Please enter a valid email address';
  }
  if (name === 'language') {
    if (!value.trim()) return 'Please select your preferred language';
  }
  return '';
}

export function validateAllFields(form: Record<string, string>) {
  const newErrors: Record<string, string> = {};
  Object.entries(form).forEach(([name, value]) => {
    const err = validateField(name, value);
    if (err) newErrors[name] = err;
  });
  return newErrors;
} 