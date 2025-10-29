// Coupon system
const couponSystem = {
    appliedCoupon: null,
    couponExpiryTime: null,
    
    applyCoupon: function(couponCode) {
        const coupons = {
            'LAUNCH25': 0.25,
            'EARLYBIRD': 0.20,
            'WELCOME10': 0.10,
            'STUDENT50': 0.50
        };

        if (coupons[couponCode]) {
            this.appliedCoupon = couponCode;
            this.couponExpiryTime = Date.now() + (15 * 60 * 1000);

            const couponStatus = document.querySelector('.coupon-status');
            if (couponStatus) {
                couponStatus.textContent = `Coupon ${couponCode} applied. Valid for 15 minutes.`;
                couponStatus.style.color = 'green';
            }

            this.startCouponTimer();
            return true;
        }
        return false;
    },

    startCouponTimer: function() {
        const existingTimer = document.querySelector('.coupon-timer');
        if (existingTimer) {
            existingTimer.remove();
        }

        const timerDisplay = document.createElement('div');
        timerDisplay.classList.add('coupon-timer');
        document.body.appendChild(timerDisplay);

        const updateTimer = () => {
            if (!this.couponExpiryTime) return;

            const timeRemaining = this.couponExpiryTime - Date.now();
            
            if (timeRemaining <= 0) {
                this.resetCoupon();
                return;
            }

            const minutes = Math.floor(timeRemaining / (60 * 1000));
            const seconds = Math.floor((timeRemaining % (60 * 1000)) / 1000);
            timerDisplay.textContent = `Coupon expires in: ${minutes}m ${seconds}s`;
            requestAnimationFrame(updateTimer);
        };

        updateTimer();
    },

    resetCoupon: function() {
        this.appliedCoupon = null;
        this.couponExpiryTime = null;

        const timerDisplay = document.querySelector('.coupon-timer');
        if (timerDisplay) {
            timerDisplay.remove();
        }

        const couponStatus = document.querySelector('.coupon-status');
        if (couponStatus) {
            couponStatus.textContent = '';
        }

        const couponInput = document.querySelector('.coupon-input');
        if (couponInput) {
            couponInput.value = '';
        }
    }
};

// Global pricing data
let countryPricing = null;

// Function to load country pricing data
async function loadCountryPricing() {
    try {
        const response = await fetch('../countryPricing.json');
        countryPricing = await response.json();
        console.log('Loaded pricing data for countries');
        return true;
    } catch (error) {
        console.error('Error loading country pricing:', error);
        return false;
    }
}

// Function to get country code from country name
function getCountryCode(countryName) {
    if (!countryPricing) return 'IN';
    return Object.keys(countryPricing).find(code => 
        countryPricing[code].name === countryName
    ) || 'IN';
}

// Function to get pricing for a specific country
function getCountryPricing(countryName, planType, device, duration) {
    const countryCode = getCountryCode(countryName);
    const country = countryPricing[countryCode];
    
    if (!country) return null;
    
    try {
        return {
            price: country[planType][device][duration],
            currency: country.currency
        };
    } catch (error) {
        console.error('Error getting price:', error);
        return null;
    }
}

// Country mapping for automatic detection
const countryToRegionMap = {
    'IN': 'India',
    'US': 'United States',
    'GB': 'United Kingdom',
    'DE': 'European Union',
    'FR': 'European Union',
    'IT': 'European Union',
    'ES': 'European Union',
    'AU': 'Australia'
};

// Get coupon discount helper function
function getCouponDiscount(couponCode) {
    const coupons = {
        'LAUNCH25': 0.25,
        'EARLYBIRD': 0.20,
        'WELCOME10': 0.10,
        'STUDENT50': 0.50
    };
    return coupons[couponCode] || 0;
}

// Function to update device access dropdown visibility
function updateDeviceDropdown(selectedDuration) {
    const deviceDropdown = document.querySelector('.device-dropdown');
    const deviceOptions = deviceDropdown.querySelectorAll('.dropdown-list li');
    const selectedText = deviceDropdown.querySelector('.selected-text');

    // Reset to Mobile + Desktop if other options are selected
    if (selectedDuration === 'Lifetime' && selectedText.textContent !== 'Mobile + Desktop') {
        selectedText.textContent = 'Mobile + Desktop';
    }

    // Show/hide device options
    deviceOptions.forEach(option => {
        if (option.textContent === 'Mobile + Desktop') {
            option.style.display = 'block';
        } else {
            option.style.display = selectedDuration === 'Lifetime' ? 'none' : 'block';
        }
    });
}

// Function to get user's region using multiple fallback methods
async function detectUserRegion() {
    try {
        let countryCode = 'IN'; // Default to India
        let detectionMethod = 'default';

        // First try: IP API (most accurate)
        try {
            console.log('Attempting primary IP API detection...');
            const response = await fetch('https://ipapi.co/json/');
            if (!response.ok) throw new Error('Primary IP API response not ok');
            const data = await response.json();
            if (data.country_code) {
                countryCode = data.country_code;
                detectionMethod = 'ip';
                console.log('Detected country from primary IP:', countryCode);
            }
        } catch (ipError) {
            console.log('Primary IP API not available, trying backup...', ipError);
            
            // Try backup IP API
            try {
                console.log('Attempting backup IP API detection...');
                const response = await fetch('https://api.ipify.org?format=json');
                if (!response.ok) throw new Error('Backup IP API response not ok');
                const data = await response.json();
                if (data.ip) {
                    // Use the IP to get country from another service
                    const geoResponse = await fetch(`https://ipapi.co/${data.ip}/json/`);
                    if (!geoResponse.ok) throw new Error('Geo API response not ok');
                    const geoData = await geoResponse.json();
                    if (geoData.country_code) {
                        countryCode = geoData.country_code;
                        detectionMethod = 'ip_backup';
                        console.log('Detected country from backup IP:', countryCode);
                    }
                }
            } catch (backupError) {
                console.log('Backup IP API not available:', backupError);
                
                // Second try: Timezone-based detection
                const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
                console.log('Detected timezone:', timezone);

                // Timezone mapping
                const timezoneMap = {
                    'Asia/Kolkata': 'IN',
                    'Asia/Calcutta': 'IN',
                    'America/New_York': 'US',
                    'America/Los_Angeles': 'US',
                    'America/Chicago': 'US',
                    'Europe/London': 'GB',
                    'Europe/Paris': 'EU',
                    'Europe/Berlin': 'EU',
                    'Europe/Madrid': 'EU',
                    'Europe/Rome': 'EU',
                    'Australia/Sydney': 'AU',
                    'Australia/Melbourne': 'AU',
                    'America/Toronto': 'CA',
                    'America/Vancouver': 'CA',
                    'Asia/Singapore': 'SG',
                    'Asia/Tokyo': 'JP',
                    'America/Sao_Paulo': 'BR',
                    'America/Mexico_City': 'MX'
                };

                if (timezone && timezoneMap[timezone]) {
                    countryCode = timezoneMap[timezone];
                    detectionMethod = 'timezone';
                    console.log('Detected country from timezone:', countryCode);
                } else {
                    // Third try: Browser language
                    const language = navigator.language || navigator.userLanguage;
                    console.log('Browser language:', language);
                    
                    const languageMap = {
                        'en-IN': 'IN',
                        'hi-IN': 'IN',
                        'en-US': 'US',
                        'en-GB': 'GB',
                        'en-AU': 'AU',
                        'en-CA': 'CA',
                        'ja': 'JP',
                        'ja-JP': 'JP',
                        'pt-BR': 'BR',
                        'es-MX': 'MX'
                    };

                    if (language && languageMap[language]) {
                        countryCode = languageMap[language];
                        detectionMethod = 'language';
                        console.log('Detected country from language:', countryCode);
                    }
                }
            }
        }

        // Ensure the detected country is in our pricing database
        if (!countryPricing[countryCode]) {
            console.log('Detected country not in pricing database, defaulting to IN');
            countryCode = 'IN';
            detectionMethod = 'fallback';
        }

        // Get the country name from our pricing data
        const countryName = countryPricing[countryCode].name;
        console.log('Final detection result:', {
            countryCode,
            countryName,
            detectionMethod
        });
        
        // Update the country dropdown
        const countryDropdown = document.querySelector('.country-dropdown .selected-text');
        if (countryDropdown) {
            countryDropdown.textContent = countryName;
            countryDropdown.classList.remove('loading');
            updatePricing();
        }
    } catch (error) {
        console.error('Error in region detection:', error);
        // Fallback to India in case of any error
        const countryDropdown = document.querySelector('.country-dropdown .selected-text');
        if (countryDropdown) {
            countryDropdown.textContent = 'India';
            countryDropdown.classList.remove('loading');
            updatePricing();
        }
    }
}

// Function to populate country dropdown
function populateCountryDropdown() {
    const countryList = document.querySelector('.country-dropdown .dropdown-list');
    if (!countryList || !countryPricing) return;

    // Clear existing items
    countryList.innerHTML = '';

    // Sort countries by name
    const countries = Object.entries(countryPricing)
        .map(([code, data]) => ({
            code,
            name: data.name
        }))
        .sort((a, b) => a.name.localeCompare(b.name));

    // Add each country to the dropdown
    countries.forEach(country => {
        const li = document.createElement('li');
        li.textContent = country.name;
        li.setAttribute('data-code', country.code);
        countryList.appendChild(li);
    });
}

// Pricing Calculation
function updatePricing() {
    if (!countryPricing) {
        console.log('Waiting for pricing data to load...');
        return;
    }

    try {
        const countryDropdown = document.querySelector('.country-dropdown .selected-text');
        const selectedCountry = countryDropdown ? countryDropdown.textContent.trim() : 'India';
        
        // Get duration and device selections
        const durationDropdown = document.querySelector('.duration-dropdown .selected-text');
        const deviceDropdown = document.querySelector('.device-dropdown .selected-text');
        
        const selectedDuration = durationDropdown ? durationDropdown.textContent.trim() : '1 Year';
        const selectedDevice = deviceDropdown ? deviceDropdown.textContent.trim() : 'Mobile + Desktop';

        // Show/hide cards based on duration
        const priceCards = document.querySelectorAll('.price-card');
        priceCards.forEach(card => {
            if (card.classList.contains('lifetime')) {
                card.style.display = selectedDuration === 'Lifetime' ? 'block' : 'none';
            } else {
                card.style.display = selectedDuration === 'Lifetime' ? 'none' : 'block';
            }
        });

        // Update prices only for visible cards
        priceCards.forEach(card => {
            if (card.style.display === 'none') return;

            const priceElement = card.querySelector('.price-amount');
            const currencyElement = card.querySelector('.currency-symbol');
            const periodElement = card.querySelector('.price-period');

            if (!priceElement || !currencyElement) return;

            const planType = card.classList.contains('basic') ? 'basic' : 'premium';
            const pricing = getCountryPricing(selectedCountry, planType, selectedDevice, selectedDuration);

            if (pricing) {
                let finalPrice = pricing.price;

                // Apply coupon if active
                if (couponSystem.appliedCoupon) {
                    const couponDiscount = getCouponDiscount(couponSystem.appliedCoupon);
                    finalPrice = finalPrice * (1 - couponDiscount);
                }

                // Update currency symbol and price
                currencyElement.textContent = pricing.currency;
                priceElement.textContent = pricing.currency === '₹' ? 
                    Math.round(finalPrice) : 
                    finalPrice.toFixed(2);

                // Update period text
                if (periodElement) {
                    periodElement.textContent = selectedDuration === 'Lifetime' ? 
                        '(Lifetime)' : 
                        `/${selectedDuration.replace(' ', '')}`;
                }
            }
        });

    } catch (error) {
        console.error('Error updating prices:', error);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', async () => {
    // Load country pricing data first
    await loadCountryPricing();
    
    // Populate country dropdown
    populateCountryDropdown();
    
    // Then detect user's region
    await detectUserRegion();

    // Initialize pricing
    updatePricing();
    updateDeviceDropdown(document.querySelector('.duration-dropdown .selected-text').textContent);

    // Setup dropdowns
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const select = dropdown.querySelector('.dropdown-select');
        const list = dropdown.querySelector('.dropdown-list');
        const selectedText = select.querySelector('.selected-text');

        // Toggle dropdown
        select.addEventListener('click', () => {
            dropdown.classList.toggle('active');
        });

        // Select dropdown item
        const items = list.querySelectorAll('li');
        items.forEach(item => {
            item.addEventListener('click', () => {
                selectedText.textContent = item.textContent;
                dropdown.classList.remove('active');

                // If duration changed, update device dropdown
                if (dropdown.classList.contains('duration-dropdown')) {
                    updateDeviceDropdown(item.textContent);
                }
                
                updatePricing();
            });
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    });

    // Setup coupon button
    const applyCouponBtn = document.querySelector('.apply-coupon-btn');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', () => {
            const couponInput = document.querySelector('.coupon-input');
            const couponStatus = document.querySelector('.coupon-status');
            
            if (!couponInput || !couponStatus) return;

            const couponCode = couponInput.value.trim().toUpperCase();
            if (!couponCode) {
                couponStatus.textContent = 'Please enter a coupon code';
                couponStatus.style.color = 'red';
                return;
            }

            if (couponSystem.applyCoupon(couponCode)) {
                updatePricing();
            } else {
                couponStatus.textContent = 'Invalid coupon code';
                couponStatus.style.color = 'red';
            }
        });
    }

    // Setup plan selection
    const choosePlanBtns = document.querySelectorAll('.choose-plan-btn');
    choosePlanBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.price-card');
            const planName = card.querySelector('h2').textContent;
            const currentPrice = card.querySelector('.price-amount').textContent;
            const duration = document.querySelector('.duration-dropdown .selected-text').textContent;
            const deviceAccess = document.querySelector('.device-dropdown .selected-text').textContent;

            alert(`Selected ${planName}\nPrice: ${currentPrice}\nDuration: ${duration}\nDevice Access: ${deviceAccess}`);
        });
    });
});