export const siteConfig = {
  name: "VedBill",
  description: "GST Billing and Accounting Software",
  shortDes: "Free GST Billing and Accounting Software",
  url: "https://vedbill.in",
    contacts: {
        phone: "+918884-555-495",
  email: "support@vedbill.in",
        location: {
            full: "231, Katan Pahari, Shiv Durga Vihar, Faridabad, Delhi 110044, India",
            parts: {
                address: "231, Katan Pahari, Shiv Durga Vihar",
                city: "Faridabad",
                state: "Haryana",
                postalCode: "121009",
                country: "India"
            }
        },
        workingHours: "Monday To Saturday, 09:00 AM To 09:00 PM",
        social: {
            facebook: "https://www.facebook.com/vedbillapp",
            twitter: "https://twitter.com/vedbillapp",
            linkedin: "https://in.linkedin.com/in/vedbillapp",
            instagram: "https://www.instagram.com/vedbillapp",
            youtube: "https://www.youtube.com/@vedbillapp"
        }
    },
    languages: [
        { code: "en", name: "English" },
        { code: "as", name: "Assamese (অসমীয়া)" },
        { code: "bn", name: "Bengali (বাংলা)" },
        { code: "gu", name: "Gujarati (ગુજરાતી)" },
        { code: "hi", name: "Hindi (हिंदी)" },
        { code: "kn", name: "Kannada (ಕನ್ನಡ)" },
        { code: "ks", name: "Kashmiri (کٲشُر)" },
        { code: "ml", name: "Malayalam (മലയാളം)" },
        { code: "mr", name: "Marathi (मराठी)" },
        { code: "or", name: "Odia (ଓଡ଼ିଆ)" },
        { code: "pa", name: "Punjabi (ਪੰਜਾਬੀ)" },
        { code: "sa", name: "Sanskrit (संस्कृतम्)" },
        { code: "ta", name: "Tamil (தமிழ்)" },
        { code: "te", name: "Telugu (తెలుగు)" },
        { code: "ur", name: "Urdu (اردو)" }
    ]
}

/**
 * List of countries with their ISO country codes, display names, international dialing codes, currency codes and locale.
 * Used for phone number input, country selection in forms, and currency display.
 */
export type CountryType = {
    code: string;
    name: string;
    dialCode: string;
    currency: string;
    currencySymbol: string;
    locale: string;
  };
  
  export const countries: (CountryType & { locale: string })[] = [
    { code: 'IN', name: 'India', dialCode: '+91', currency: 'INR', currencySymbol: '₹', locale: 'en-IN' },
    { code: 'US', name: 'United States', dialCode: '+1', currency: 'USD', currencySymbol: '$', locale: 'en-US' },
    { code: 'GB', name: 'United Kingdom', dialCode: '+44', currency: 'GBP', currencySymbol: '£', locale: 'en-GB' },
    { code: 'EU', name: 'European Union', dialCode: '', currency: 'EUR', currencySymbol: '€', locale: 'en-EU' },
    { code: 'CA', name: 'Canada', dialCode: '+1', currency: 'CAD', currencySymbol: '$', locale: 'en-CA' },
    { code: 'AU', name: 'Australia', dialCode: '+61', currency: 'AUD', currencySymbol: '$', locale: 'en-AU' },
    { code: 'SG', name: 'Singapore', dialCode: '+65', currency: 'SGD', currencySymbol: '$', locale: 'en-SG' },
    { code: 'AE', name: 'United Arab Emirates', dialCode: '+971', currency: 'AED', currencySymbol: 'د.إ', locale: 'en-AE' },
    { code: 'JP', name: 'Japan', dialCode: '+81', currency: 'JPY', currencySymbol: '¥', locale: 'ja-JP' },
    { code: 'CN', name: 'China', dialCode: '+86', currency: 'CNY', currencySymbol: '¥', locale: 'zh-CN' },
    { code: 'NZ', name: 'New Zealand', dialCode: '+64', currency: 'NZD', currencySymbol: '$', locale: 'en-NZ' },
    { code: 'ZA', name: 'South Africa', dialCode: '+27', currency: 'ZAR', currencySymbol: 'R', locale: 'en-ZA' },
    { code: 'CH', name: 'Switzerland', dialCode: '+41', currency: 'CHF', currencySymbol: 'Fr.', locale: 'de-CH' },
    { code: 'RU', name: 'Russia', dialCode: '+7', currency: 'RUB', currencySymbol: '₽', locale: 'ru-RU' },
    { code: 'BR', name: 'Brazil', dialCode: '+55', currency: 'BRL', currencySymbol: 'R$', locale: 'pt-BR' },
    { code: 'MX', name: 'Mexico', dialCode: '+52', currency: 'MXN', currencySymbol: '$', locale: 'es-MX' },
    { code: 'HK', name: 'Hong Kong', dialCode: '+852', currency: 'HKD', currencySymbol: '$', locale: 'zh-HK' },
    { code: 'MY', name: 'Malaysia', dialCode: '+60', currency: 'MYR', currencySymbol: 'RM', locale: 'ms-MY' },
    { code: 'ID', name: 'Indonesia', dialCode: '+62', currency: 'IDR', currencySymbol: 'Rp', locale: 'id-ID' },
    { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', currency: 'SAR', currencySymbol: 'ر.س', locale: 'ar-SA' },
    { code: 'KR', name: 'South Korea', dialCode: '+82', currency: 'KRW', currencySymbol: '₩', locale: 'ko-KR' },
    { code: 'TH', name: 'Thailand', dialCode: '+66', currency: 'THB', currencySymbol: '฿', locale: 'th-TH' },
    { code: 'NG', name: 'Nigeria', dialCode: '+234', currency: 'NGN', currencySymbol: '₦', locale: 'en-NG' },
    { code: 'PK', name: 'Pakistan', dialCode: '+92', currency: 'PKR', currencySymbol: '₨', locale: 'en-PK' },
    { code: 'BD', name: 'Bangladesh', dialCode: '+880', currency: 'BDT', currencySymbol: '৳', locale: 'en-BD' },
    { code: 'EG', name: 'Egypt', dialCode: '+20', currency: 'EGP', currencySymbol: '£', locale: 'ar-EG' },
    { code: 'VN', name: 'Vietnam', dialCode: '+84', currency: 'VND', currencySymbol: '₫', locale: 'vi-VN' },
    { code: 'PH', name: 'Philippines', dialCode: '+63', currency: 'PHP', currencySymbol: '₱', locale: 'en-PH' },
    { code: 'DE', name: 'Germany', dialCode: '+49', currency: 'EUR', currencySymbol: '€', locale: 'de-DE' },
    { code: 'FR', name: 'France', dialCode: '+33', currency: 'EUR', currencySymbol: '€', locale: 'fr-FR' },
  ];

 export const tierFeatures = {
    free: {
      name: "Free",
      features: [
        "Simple GST Billing",
        "Ledger View, Payment History, Expense Tracking",
        "Multi Unit Stock Tracking",
        "Unlimited Firms",
        "1 Device Only",
        "Basic Support",
        "Auto Cloud Backup + Manual Option",
        "Export to Excel/PDF (Billing, GST, Stock)",
        "Save Customer Info",
        "Mobile/Web/Desktop (1 at a time)"
      ]
    },
    basic: {
      name: "Basic",
      features: [
        "Simple GST Billing",
        "Ledger View, Payment History, Expense Tracking",
        "Multi Unit Stock Tracking",
        "Unlimited Firms",
        "1 Device Only",
        "Basic Support",
        "Auto Cloud Backup + Manual Option",
        "Export to Excel/PDF (Billing, GST, Stock)",
        "Save Customer Info",
        "Mobile/Web/Desktop (1 at a time)"
      ]
    },
    premium: {
      name: "Premium",
      features: [
        "Advanced GST Billing + E-Way Bill + E-Invoice",
        "Ledger View, Payment History, Expense Tracking",
        "Low Stock Alerts, Batch/Expiry, Stock Reports",
        "Unlimited Firms",
        "3 Devices (Mobile + Web + Desktop)",
        "Role-Based Staff Access",
        "Auto Cloud Backup + Manual Option",
        "Export to Excel/PDF (Billing, GST, Stock)",
        "Customized Header (Logo, Title, Terms, Signature)",
        "Due Reminders via SMS/WhatsApp",
        "Priority Support (WhatsApp/Call)",
        "Use All Platforms with Real-Time Sync"
      ]
    }

  };

