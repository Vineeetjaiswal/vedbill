document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.querySelector('.toggle-button');
    const navbarLinks = document.querySelector('.navbar-links');
    const downloadTriggers = document.querySelectorAll('.download-trigger');
    const downloadModal = document.getElementById('downloadModal');
    const closeModal = document.querySelector('.close-modal');
    // const downloadForm = document.getElementById('downloadForm');
    const phoneNumberInput = document.getElementById('phoneNumber');
    const errorMessage = document.getElementById('errorMessage');
    const faqItems = document.querySelectorAll('.faq-item');
    const mainDownloadBtn = document.querySelector('.hero-content .download-trigger');
    const fixedDownloadBtn = document.querySelector('.fixed-download-btn');
    const autoDetectBtn = document.getElementById('autoDetectBtn');
    const osButtons = document.querySelectorAll('.os-btn[data-os]');
    const architectureSelection = document.querySelector('.architecture-selection');
    const archOptions = document.querySelector('.arch-options');
    const backBtn = document.querySelector('.back-btn');
    const manualSelect = document.querySelector('.manual-select .os-options');

    // let releaseDataCache = null;
    // let cacheTimestamp = 0;
    // const CACHE_DURATION = 5 * 60 * 1000;

    // const architectureInfo = {
    //     x64: { icon: 'fas fa-microchip', label: '64-bit (x64)' },
    //     x86: { icon: 'fas fa-microchip', label: '32-bit (x86)' },
    //     arm64: { icon: 'fas fa-microchip', label: 'ARM64' },
    //     universal: { icon: 'fas fa-globe', label: 'Universal' }
    // };

    // function detectSystemInfo() {
    //     const userAgent = window.navigator.userAgent.toLowerCase();
    //     const platform = window.navigator.platform.toLowerCase();
        
    //     let os = null;
    //     if (userAgent.includes('win')) os = 'windows';
    //     else if (userAgent.includes('mac')) os = 'mac';
    //     else if (userAgent.includes('linux')) os = 'linux';
        
    //     let architecture = 'x64';
        
    //     if (userAgent.includes('arm') || userAgent.includes('aarch64')) {
    //         architecture = 'arm64';
    //     } else if (userAgent.includes('x86_64') || userAgent.includes('amd64')) {
    //         architecture = 'x64';
    //     } else if (userAgent.includes('x86') || userAgent.includes('i386') || userAgent.includes('i686')) {
    //         architecture = 'x86';
    //     }
        
    //     if (os === 'mac') {
    //         if (userAgent.includes('macintosh') && (userAgent.includes('arm') || userAgent.includes('aarch64'))) {
    //             architecture = 'arm64';
    //         }
    //     }
        
    //     return { os, architecture, userAgent, platform };
    // }

    // const downloadConfigs = {
    //     windows: {
    //         x64: { 
    //             extensions: ['.exe'], 
    //             keywords: ['windows', 'x64', 'x64.exe'],
    //             patterns: ['windows', 'x64']
    //         },
    //         x86: { 
    //             extensions: ['.exe'], 
    //             keywords: ['windows', 'ia32', 'ia32.exe'],
    //             patterns: ['windows', 'ia32']
    //         },
    //         arm64: { 
    //             extensions: ['.exe'], 
    //             keywords: ['windows', 'arm64', 'arm64.exe'],
    //             patterns: ['windows', 'arm64']
    //         },
    //         fallback: { 
    //             extensions: ['.exe'], 
    //             keywords: ['windows', 'vedbill-Setup-windows'],
    //             patterns: ['windows']
    //         }
    //     },
    //     mac: {
    //         x64: { 
    //             extensions: ['.dmg'], 
    //             keywords: ['mac', 'x64', 'intel'],
    //             patterns: ['mac', 'x64']
    //         },
    //         arm64: { 
    //             extensions: ['.dmg'], 
    //             keywords: ['mac', 'arm64', 'apple-silicon'],
    //             patterns: ['mac', 'arm64']
    //         },
    //         fallback: { 
    //             extensions: ['.dmg'], 
    //             keywords: ['mac', 'vedbill-Setup-mac'],
    //             patterns: ['mac']
    //         }
    //     },
    //     linux: {
    //         x64: { 
    //             extensions: ['.AppImage', '.deb'], 
    //             keywords: ['linux', 'x86_64', 'amd64'],
    //             patterns: ['linux', 'x86_64', 'amd64']
    //         },
    //         x86: { 
    //             extensions: ['.AppImage', '.deb'], 
    //             keywords: ['linux', 'x86', '32bit'],
    //             patterns: ['linux', 'x86']
    //         },
    //         arm64: { 
    //             extensions: ['.AppImage', '.deb'], 
    //             keywords: ['linux', 'arm64'],
    //             patterns: ['linux', 'arm64']
    //         },
    //         fallback: { 
    //             extensions: ['.AppImage', '.deb'], 
    //             keywords: ['linux', 'vedbill-Setup-linux'],
    //             patterns: ['linux']
    //         }
    //     }
    // };

    // async function getReleaseData() {
    //     const now = Date.now();
        
    //     if (releaseDataCache && (now - cacheTimestamp) < CACHE_DURATION) {
    //         return releaseDataCache;
    //     }

    //     try {
    //         const response = await fetch('https://api.github.com/repos/vedbill-official/vedbill/releases/latest');
    //         const data = await response.json();
            
    //         releaseDataCache = data;
    //         cacheTimestamp = now;
            
    //         return data;
    //     } catch (error) {
    //         console.error('Error fetching release data:', error);
    //         throw error;
    //     }
    // }

    // async function getDownloadUrl(os, architecture = 'x64') {
    //     try {
    //         const data = await getReleaseData();
            
    //         if (!data.assets) {
    //             throw new Error('No assets found in the release');
    //         }

    //         const assets = data.assets;
    //         const releaseVersion = data.tag_name.replace('v', '');

    //         let config = downloadConfigs[os]?.[architecture];
            
    //         if (!config) {
    //             config = downloadConfigs[os]?.fallback;
    //             if (!config) {
    //                 throw new Error(`Unsupported combination: ${os} ${architecture}`);
    //             }
    //         }

    //         let bestMatch = null;
    //         let bestScore = 0;

    //         for (const asset of assets) {
    //             if (asset.name.includes('.blockmap')) continue;
                
    //             const assetName = asset.name.toLowerCase();
    //             let score = 0;
                
    //             const hasValidExtension = config.extensions.some(ext => 
    //                 assetName.endsWith(ext.toLowerCase())
    //             );
    //             if (!hasValidExtension) continue;
                
    //             config.patterns.forEach(pattern => {
    //                 if (assetName.includes(pattern.toLowerCase())) {
    //                     score += 2;
    //                 }
    //             });
                
    //             config.keywords.forEach(keyword => {
    //                 if (assetName.includes(keyword.toLowerCase())) {
    //                     score += 1;
    //                 }
    //             });
                
    //             if (assetName.includes(architecture.toLowerCase())) {
    //                 score += 3;
    //             }
                
    //             if (assetName.includes(os.toLowerCase())) {
    //                 score += 1;
    //             }
                
    //             if (os === 'linux' && assetName.endsWith('.appimage')) {
    //                 score += 1;
    //             }
                
    //             if (assetName.includes(architecture.toLowerCase()) && !assetName.includes('universal')) {
    //                 score += 2;
    //             }
                
    //             if (score > bestScore) {
    //                 bestScore = score;
    //                 bestMatch = asset;
    //             }
    //         }

    //         if (!bestMatch) {
    //             const fallbackAsset = assets.find(asset => {
    //                 const assetName = asset.name.toLowerCase();
    //                 return config.extensions.some(ext => assetName.endsWith(ext.toLowerCase())) &&
    //                            assetName.includes(os.toLowerCase()) &&
    //                            !asset.name.includes('.blockmap');
    //             });
                
    //             if (fallbackAsset) {
    //                 return {
    //                     downloadUrl: fallbackAsset.browser_download_url,
    //                     fileName: fallbackAsset.name,
    //                     version: releaseVersion,
    //                     architecture: 'fallback'
    //                 };
    //             }
                
    //             throw new Error(`No download available for ${os} ${architecture}`);
    //         }

    //         return {
    //             downloadUrl: bestMatch.browser_download_url,
    //             fileName: bestMatch.name,
    //             version: releaseVersion,
    //             architecture: architecture
    //         };
    //     } catch (error) {
    //         console.error('Error fetching release info:', error);
    //         throw error;
    //     }
    // }

    // async function handleDownload(os, architecture = null) {
    //     try {
    //         if (!architecture) {
    //             const systemInfo = detectSystemInfo();
    //             architecture = systemInfo.architecture;
    //         }
            
    //         const availableArchs = await getAvailableArchitectures();
    //         const supportedArchs = availableArchs[os] || [];
            
    //         let isArchitectureSupported = supportedArchs.includes(architecture);
    //         let fallbackArchitecture = null;
            
    //         if (!isArchitectureSupported && supportedArchs.length > 0) {
    //             if (supportedArchs.includes('x64')) {
    //                 fallbackArchitecture = 'x64';
    //             } else if (supportedArchs.includes('universal')) {
    //                 fallbackArchitecture = 'universal';
    //             } else {
    //                 fallbackArchitecture = supportedArchs[0];
    //             }
    //         }
            
    //         const downloadInfo = await getDownloadUrl(os, fallbackArchitecture || architecture);
            
    //         document.querySelector('.os-selection').style.display = 'none';
    //         downloadForm.style.display = 'block';
            
    //         downloadForm.dataset.selectedOs = os;
    //         downloadForm.dataset.architecture = fallbackArchitecture || architecture;
    //         downloadForm.dataset.downloadUrl = downloadInfo.downloadUrl;
    //         downloadForm.dataset.fileName = downloadInfo.fileName;
    //         downloadForm.dataset.version = downloadInfo.version;
            
    //         let messageColor = '#4CAF50';
    //         let messageText = `Detected: ${os} ${architecture}`;
            
    //         if (downloadInfo.architecture === 'fallback' || fallbackArchitecture) {
    //             messageText = `Detected: ${os} ${architecture} → Using ${fallbackArchitecture || 'compatible'} version`;
    //             messageColor = '#FF9800';
    //         }
            
    //         errorMessage.textContent = messageText;
    //         errorMessage.style.color = messageColor;
    //     } catch (error) {
    //         errorMessage.textContent = error.message || 'Could not get download information. Please try again.';
    //         errorMessage.style.color = '#f44336';
    //     }
    // }

    // if (autoDetectBtn) {
    //     autoDetectBtn.addEventListener('click', () => {
    //         const systemInfo = detectSystemInfo();
    //         if (systemInfo.os) {
    //             handleDownload(systemInfo.os, systemInfo.architecture);
    //         } else {
    //             errorMessage.textContent = 'Could not detect your operating system. Please select manually.';
    //             errorMessage.style.color = '#f44336';
    //         }
    //     });
    // }

    // osButtons.forEach(button => {
    //     button.addEventListener('click', () => {
    //         const selectedOS = button.dataset.os;
    //         populateArchitectureOptions(selectedOS);
    //     });
    // });

    if (toggleButton && navbarLinks) {
        toggleButton.addEventListener('click', () => {
            navbarLinks.classList.toggle('active');
        });
    }

    // downloadTriggers.forEach(trigger => {
    //     trigger.addEventListener('click', (e) => {
    //         e.preventDefault();
    //         if (downloadModal) {
    //             downloadModal.classList.add('show');
    //             downloadForm.reset();
    //             document.querySelector('.os-selection').style.display = 'block';
    //             downloadForm.style.display = 'none';
    //             manualSelect.style.display = 'grid';
    //             architectureSelection.style.display = 'none';
    //             errorMessage.textContent = '';
    //             errorMessage.style.color = '#f44336';
    //         }
    //     });
    // });

    // if (closeModal && downloadModal) {
    //     closeModal.addEventListener('click', () => {
    //         downloadModal.classList.remove('show');
    //     });

    //     window.addEventListener('click', (event) => {
    //         if (event.target === downloadModal) {
    //             downloadModal.classList.remove('show');
    //         }
    //     });
    // }

    // if (downloadForm && phoneNumberInput) {
    //     downloadForm.addEventListener('submit', (e) => {
    //         e.preventDefault();

    //         const phoneNumber = phoneNumberInput.value.trim();
    //         const phoneRegex = /^[0-9]{10,15}$/;
    //         const selectedOS = downloadForm.dataset.selectedOs;
    //         const architecture = downloadForm.dataset.architecture;
    //         const downloadUrl = downloadForm.dataset.downloadUrl;
    //         const fileName = downloadForm.dataset.fileName;
    //         const version = downloadForm.dataset.version;

    //         if (!phoneRegex.test(phoneNumber)) {
    //             errorMessage.textContent = 'Please enter a valid phone number.';
    //             errorMessage.style.color = '#f44336';
    //             phoneNumberInput.focus();
    //             return;
    //         }

    //         errorMessage.textContent = '';

    //         fetch('https://api.vedbill.in/api/downloads', {
    //             method: 'POST',
    //             headers: { 'Content-Type': 'application/json' },
    //             body: JSON.stringify({ 
    //                 phone: phoneNumber,
    //                 os: selectedOS,
    //                 architecture: architecture,
    //                 version: version
    //             })
    //         })
    //         .then(response => response.json())
    //         .then(data => {
    //             if (data.success) {
    //                 const iframe = document.createElement('iframe');
    //                 iframe.style.display = 'none';
    //                 document.body.appendChild(iframe);
                    
    //                 iframe.src = downloadUrl;
                    
    //                 setTimeout(() => {
    //                     document.body.removeChild(iframe);
    //                 }, 5000);

    //                 alert(`Download initiated! We'll send additional instructions to ${phoneNumber}`);
    //                 downloadModal.classList.remove('show');
    //                 downloadForm.reset();
    //             } else {
    //                 errorMessage.textContent = data.message || 'Something went wrong. Please try again.';
    //                 errorMessage.style.color = '#f44336';
    //             }
    //         })
    //         .catch(err => {
    //             console.error('Fetch error:', err);
    //             errorMessage.textContent = 'Server error. Please try again.';
    //             errorMessage.style.color = '#f44336';
    //         });
    //     });
    // }

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                item.classList.toggle('active');
            });
        }
    });

    // if (mainDownloadBtn && fixedDownloadBtn) {
    //     window.addEventListener('scroll', () => {
    //         const mainBtnRect = mainDownloadBtn.getBoundingClientRect();
    //         if (mainBtnRect.bottom < 0) {
    //             fixedDownloadBtn.classList.add('visible');
    //         } else {
    //             fixedDownloadBtn.classList.remove('visible');
    //         }
    //     });
    // }

    // async function getAvailableArchitectures() {
    //     try {
    //         const data = await getReleaseData();
            
    //         if (!data.assets) {
    //             return { windows: [], mac: [], linux: [] };
    //         }

    //         const architectures = {
    //             windows: [],
    //             mac: [],
    //             linux: []
    //         };

    //         data.assets.forEach(asset => {
    //             if (asset.name.includes('.blockmap')) return;
                
    //             const assetName = asset.name.toLowerCase();
                
    //             if (assetName.includes('windows')) {
    //                 if (assetName.includes('x64')) architectures.windows.push('x64');
    //                 if (assetName.includes('ia32')) architectures.windows.push('x86');
    //                 if (assetName.includes('arm64')) architectures.windows.push('arm64');
    //                 if (!assetName.includes('x64') && !assetName.includes('ia32') && !assetName.includes('arm64')) {
    //                     architectures.windows.push('universal');
    //                 }
    //             } else if (assetName.includes('mac')) {
    //                 if (assetName.includes('x64')) architectures.mac.push('x64');
    //                 if (assetName.includes('arm64')) architectures.mac.push('arm64');
    //                 if (!assetName.includes('x64') && !assetName.includes('arm64')) {
    //                     architectures.mac.push('universal');
    //                 }
    //             } else if (assetName.includes('linux')) {
    //                 if (assetName.includes('x86_64') || assetName.includes('amd64')) architectures.linux.push('x64');
    //                 if (assetName.includes('x86') || assetName.includes('i386')) architectures.linux.push('x86');
    //                 if (assetName.includes('arm64')) architectures.linux.push('arm64');
    //                 if (!assetName.includes('x86_64') && !assetName.includes('amd64') && !assetName.includes('x86') && !assetName.includes('i386') && !assetName.includes('arm64')) {
    //                     architectures.linux.push('universal');
    //                 }
    //             }
    //         });

    //         Object.keys(architectures).forEach(os => {
    //             architectures[os] = [...new Set(architectures[os])];
    //         });

    //         return architectures;
    //     } catch (error) {
    //         console.error('Error detecting available architectures:', error);
    //         return { windows: [], mac: [], linux: [] };
    //     }
    // }

    // async function preloadReleaseData() {
    //     try {
    //         await getReleaseData();
    //         console.log('Release data preloaded successfully');
    //     } catch (error) {
    //         console.warn('Failed to preload release data:', error);
    //     }
    // }

    // preloadReleaseData();

    // if (downloadModal) {
    //     downloadModal.classList.remove('show');
    // }

    // async function populateArchitectureOptions(selectedOS) {
    //     try {
    //         const availableArchs = await getAvailableArchitectures();
    //         const supportedArchs = availableArchs[selectedOS] || [];
            
    //         archOptions.innerHTML = '';
            
    //         if (supportedArchs.length === 0) {
    //             archOptions.innerHTML = '<p style="text-align: center; color: #64748b;">No architectures available for this OS</p>';
    //             return;
    //         }
            
    //         supportedArchs.forEach(arch => {
    //             const archBtn = document.createElement('button');
    //             archBtn.className = 'arch-btn';
    //             archBtn.dataset.architecture = arch;
                
    //             const info = architectureInfo[arch] || { icon: 'fas fa-microchip', label: arch };
                
    //             archBtn.innerHTML = `
    //                 <i class="${info.icon}"></i>
    //                 <span>${info.label}</span>
    //             `;
                
    //             archBtn.addEventListener('click', () => {
    //                 document.querySelectorAll('.arch-btn').forEach(btn => btn.classList.remove('selected'));
    //                 archBtn.classList.add('selected');
                    
    //                 handleDownload(selectedOS, arch);
    //             });
                
    //             archOptions.appendChild(archBtn);
    //         });
            
    //         manualSelect.style.display = 'none';
    //         architectureSelection.style.display = 'block';
            
    //     } catch (error) {
    //         console.error('Error populating architecture options:', error);
    //         archOptions.innerHTML = '<p style="text-align: center; color: #f44336;">Error loading architectures</p>';
    //     }
    // }

    if (backBtn) {
        backBtn.addEventListener('click', () => {
            architectureSelection.style.display = 'none';
            manualSelect.style.display = 'grid';
        });
    }
});