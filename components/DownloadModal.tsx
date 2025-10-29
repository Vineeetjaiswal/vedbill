import React, { useState, useEffect, useCallback } from 'react';
import { Wand2, Apple, Laptop, Cpu, Globe, ArrowLeft, Server } from 'lucide-react';
import { toast } from 'sonner';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const architectureInfo: Record<string, { icon: React.ReactNode; label: string }> = {
  x64: { icon: <Cpu size={18} />, label: '64-bit (x64)' },
  x86: { icon: <Cpu size={18} />, label: '32-bit (x86)' },
  arm64: { icon: <Cpu size={18} />, label: 'ARM64' },
  universal: { icon: <Globe size={18} />, label: 'Universal' },
};

const downloadConfigs = {
  windows: {
    x64: {
      extensions: ['.exe'],
      keywords: ['windows', 'x64', 'x64.exe'],
      patterns: ['windows', 'x64'],
    },
    x86: {
      extensions: ['.exe'],
      keywords: ['windows', 'ia32', 'ia32.exe'],
      patterns: ['windows', 'ia32'],
    },
    arm64: {
      extensions: ['.exe'],
      keywords: ['windows', 'arm64', 'arm64.exe'],
      patterns: ['windows', 'arm64'],
    },
    fallback: {
      extensions: ['.exe'],
      keywords: ['windows', 'vedbill-Setup-windows'],
      patterns: ['windows'],
    },
  },
  mac: {
    x64: {
      extensions: ['.dmg'],
      keywords: ['mac', 'x64', 'intel'],
      patterns: ['mac', 'x64'],
    },
    arm64: {
      extensions: ['.dmg'],
      keywords: ['mac', 'arm64', 'apple-silicon'],
      patterns: ['mac', 'arm64'],
    },
    fallback: {
      extensions: ['.dmg'],
      keywords: ['mac', 'vedbill-Setup-mac'],
      patterns: ['mac'],
    },
  },
  linux: {
    x64: {
      extensions: ['.AppImage', '.deb'],
      keywords: ['linux', 'x86_64', 'amd64'],
      patterns: ['linux', 'x86_64', 'amd64'],
    },
    x86: {
      extensions: ['.AppImage', '.deb'],
      keywords: ['linux', 'x86', '32bit'],
      patterns: ['linux', 'x86'],
    },
    arm64: {
      extensions: ['.AppImage', '.deb'],
      keywords: ['linux', 'arm64'],
      patterns: ['linux', 'arm64'],
    },
    fallback: {
      extensions: ['.AppImage', '.deb'],
      keywords: ['linux', 'vedbill-Setup-linux'],
      patterns: ['linux'],
    },
  },
};

function detectSystemInfo() {
  const userAgent = window.navigator.userAgent.toLowerCase();
  const platform = window.navigator.platform.toLowerCase();
  let os: string | null = null;
  if (userAgent.includes('win')) os = 'windows';
  else if (userAgent.includes('mac')) os = 'mac';
  else if (userAgent.includes('linux')) os = 'linux';
  let architecture = 'x64';
  if (userAgent.includes('arm') || userAgent.includes('aarch64')) {
    architecture = 'arm64';
  } else if (userAgent.includes('x86_64') || userAgent.includes('amd64')) {
    architecture = 'x64';
  } else if (userAgent.includes('x86') || userAgent.includes('i386') || userAgent.includes('i686')) {
    architecture = 'x86';
  }
  if (os === 'mac') {
    if (userAgent.includes('macintosh') && (userAgent.includes('arm') || userAgent.includes('aarch64'))) {
      architecture = 'arm64';
    }
  }
  return { os, architecture, userAgent, platform };
}

async function getReleaseData() {
  // Updated to use the correct repo for releases
  const response = await fetch('https://api.github.com/repos/ravigne/vedbillapp/releases/latest');
  if (!response.ok) throw new Error('Failed to fetch release data');
  return response.json();
}

async function getAvailableArchitectures(): Promise<{ [key: string]: string[]; windows: string[]; mac: string[]; linux: string[] }> {
  try {
    const data = await getReleaseData();
    if (!data.assets) return { windows: [], mac: [], linux: [] };
    const architectures: { [key: string]: string[]; windows: string[]; mac: string[]; linux: string[] } = { windows: [], mac: [], linux: [] };
    data.assets.forEach((asset: any) => {
      if (asset.name.includes('.blockmap')) return;
      const assetName = asset.name.toLowerCase();
      if (assetName.includes('windows')) {
        if (assetName.includes('x64')) architectures.windows.push('x64');
        if (assetName.includes('ia32')) architectures.windows.push('x86');
        if (assetName.includes('arm64')) architectures.windows.push('arm64');
        if (!assetName.includes('x64') && !assetName.includes('ia32') && !assetName.includes('arm64')) architectures.windows.push('universal');
      } else if (assetName.includes('mac')) {
        if (assetName.includes('x64')) architectures.mac.push('x64');
        if (assetName.includes('arm64')) architectures.mac.push('arm64');
        if (!assetName.includes('x64') && !assetName.includes('arm64')) architectures.mac.push('universal');
      } else if (assetName.includes('linux')) {
        if (assetName.includes('x86_64') || assetName.includes('amd64')) architectures.linux.push('x64');
        if (assetName.includes('x86') || assetName.includes('i386')) architectures.linux.push('x86');
        if (assetName.includes('arm64')) architectures.linux.push('arm64');
        if (!assetName.includes('x86_64') && !assetName.includes('amd64') && !assetName.includes('x86') && !assetName.includes('i386') && !assetName.includes('arm64')) architectures.linux.push('universal');
      }
    });
    Object.keys(architectures).forEach(os => {
      architectures[os] = Array.from(new Set(architectures[os]));
    });
    return architectures;
  } catch {
    return { windows: [], mac: [], linux: [] };
  }
}

async function getDownloadUrl(os: string, architecture: string = 'x64') {
  const data = await getReleaseData();
  if (!data.assets) throw new Error('No assets found in the release');
  const assets = data.assets;
  const releaseVersion = data.tag_name.replace('v', '');
  let config = (downloadConfigs as any)[os]?.[architecture];
  if (!config) {
    config = (downloadConfigs as any)[os]?.fallback;
    if (!config) throw new Error(`Unsupported combination: ${os} ${architecture}`);
  }
  let bestMatch = null;
  let bestScore = 0;
  for (const asset of assets) {
    if (asset.name.includes('.blockmap')) continue;
    const assetName = asset.name.toLowerCase();
    let score = 0;
    const hasValidExtension = config.extensions.some((ext: string) => assetName.endsWith(ext.toLowerCase()));
    if (!hasValidExtension) continue;
    config.patterns.forEach((pattern: string) => {
      if (assetName.includes(pattern.toLowerCase())) score += 2;
    });
    config.keywords.forEach((keyword: string) => {
      if (assetName.includes(keyword.toLowerCase())) score += 1;
    });
    if (assetName.includes(architecture.toLowerCase())) score += 3;
    if (assetName.includes(os.toLowerCase())) score += 1;
    if (os === 'linux' && assetName.endsWith('.appimage')) score += 1;
    if (assetName.includes(architecture.toLowerCase()) && !assetName.includes('universal')) score += 2;
    if (score > bestScore) {
      bestScore = score;
      bestMatch = asset;
    }
  }
  if (!bestMatch) {
    const fallbackAsset = assets.find((asset: any) => {
      const assetName = asset.name.toLowerCase();
      return config.extensions.some((ext: string) => assetName.endsWith(ext.toLowerCase())) && assetName.includes(os.toLowerCase()) && !asset.name.includes('.blockmap');
    });
    if (fallbackAsset) {
      return {
        downloadUrl: fallbackAsset.browser_download_url,
        fileName: fallbackAsset.name,
        version: releaseVersion,
        architecture: 'fallback',
      };
    }
    throw new Error(`No download available for ${os} ${architecture}`);
  }
  return {
    downloadUrl: bestMatch.browser_download_url,
    fileName: bestMatch.name,
    version: releaseVersion,
    architecture: architecture,
  };
}

const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose }) => {
  // State for modal logic
  const [step, setStep] = useState<'os' | 'arch' | 'form'>('os');
  const [selectedOS, setSelectedOS] = useState<string | null>(null);
  const [availableArchs, setAvailableArchs] = useState<string[]>([]);
  const [selectedArch, setSelectedArch] = useState<string | null>(null);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [downloadInfo, setDownloadInfo] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; color: string } | null>(null);

  // Reset modal state when opened/closed
  useEffect(() => {
    if (isOpen) {
      setStep('os');
      setSelectedOS(null);
      setAvailableArchs([]);
      setSelectedArch(null);
      setPhone('');
      setError('');
      setDownloadInfo(null);
      setLoading(false);
      setMessage(null);
    }
  }, [isOpen]);

  // Manual OS selection
  useEffect(() => {
    if (selectedOS && step === 'arch') {
      setAvailableArchs([]);
      setSelectedArch(null);
      setMessage(null);
      setLoading(true);
      getAvailableArchitectures().then(archs => {
        setAvailableArchs(archs[selectedOS] || []);
        setLoading(false);
      });
    }
  }, [selectedOS, step]);

  // Manual architecture selection
  useEffect(() => {
    if (selectedOS && selectedArch && step === 'form') {
      setLoading(true);
      setError('');
      setMessage(null);
      getDownloadUrl(selectedOS, selectedArch)
        .then(info => {
          setDownloadInfo(info);
          setLoading(false);
          setMessage({ text: `Selected: ${selectedOS} ${selectedArch}`, color: '#4CAF50' });
        })
        .catch(err => {
          setError(err.message || 'Could not get download information. Please try again.');
          setLoading(false);
        });
    }
  }, [selectedArch, selectedOS, step]);

  // Manual flow: OS button click
  const handleManualOS = (os: string) => {
    setSelectedOS(os);
    setStep('arch');
    setDownloadInfo(null);
    setError('');
    setMessage(null);
  };

  // Manual flow: Arch button click
  const handleManualArch = (arch: string) => {
    setSelectedArch(arch);
    setStep('form');
    setDownloadInfo(null);
    setError('');
    setMessage(null);
  };

  // Auto-detect handler (matches script.js logic)
  const handleAutoDetect = useCallback(async () => {
    setLoading(true);
    setError('');
    setMessage(null);
    setDownloadInfo(null);
    setSelectedOS(null);
    setSelectedArch(null);
    setStep('os');
    try {
      const systemInfo = detectSystemInfo();
      if (!systemInfo.os) {
        setError('Could not detect your operating system. Please select manually.');
        setLoading(false);
        return;
      }
      const archs = await getAvailableArchitectures();
      const supportedArchs = archs[systemInfo.os] || [];
      let archToUse = systemInfo.architecture;
      let fallbackArch = null;
      if (!supportedArchs.includes(archToUse) && supportedArchs.length > 0) {
        if (supportedArchs.includes('x64')) fallbackArch = 'x64';
        else if (supportedArchs.includes('universal')) fallbackArch = 'universal';
        else fallbackArch = supportedArchs[0];
        archToUse = fallbackArch;
      }
      if (!archToUse) {
        setError('No compatible architecture found for your OS.');
        setLoading(false);
        return;
      }
      setSelectedOS(systemInfo.os);
      setSelectedArch(archToUse);
      setStep('form');
      setAvailableArchs(supportedArchs);
      const info = await getDownloadUrl(systemInfo.os, archToUse);
      setDownloadInfo(info);
      setMessage({
        text:
          info.architecture === 'fallback' || fallbackArch
            ? `Detected: ${systemInfo.os} ${systemInfo.architecture} → Using ${fallbackArch || 'compatible'} version`
            : `Detected: ${systemInfo.os} ${systemInfo.architecture}`,
        color: info.architecture === 'fallback' || fallbackArch ? '#FF9800' : '#4CAF50',
      });
    } catch (err: any) {
      setError(err.message || 'Could not get download information. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Download form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!phone.match(/^[0-9]{10,15}$/)) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!downloadInfo || !selectedOS || !selectedArch) {
      setError('Missing download information.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/downloads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          os: selectedOS,
          architecture: selectedArch,
          version: downloadInfo.version,
        }),
      });
      const data = await res.json();
      if (data.success) {
        // Download via hidden iframe
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        document.body.appendChild(iframe);
        iframe.src = downloadInfo.downloadUrl;
        setTimeout(() => {
          document.body.removeChild(iframe);
        }, 5000);
        toast.success(`Downloading`)
        onClose();
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Modal visibility
  if (!isOpen) return null;

  return (
    <div id="downloadModal" className="modal" style={{ display: isOpen ? 'block' : 'none' }}>
      <div className="modal-content">
        <span className="close-modal" onClick={onClose}>&times;</span>
  <h2>Download VedBill</h2>
        <p className="modal-subtext">Choose your operating system or let us detect it automatically</p>

        {/* OS Selection Step */}
        {step === 'os' && (
          <div className="os-selection">
            <div className="auto-detect">
              <button id="autoDetectBtn" className="os-btn" onClick={handleAutoDetect} disabled={loading}>
                <Wand2 size={18} style={{ marginRight: 8 }} />
                Auto Detect (Recommended)
              </button>
            </div>
            <div className="manual-select">
              <h3>Or select manually:</h3>
              <div className="os-options">
                <button className="os-btn" data-os="windows" onClick={() => handleManualOS('windows')} disabled={loading}>
                  <Laptop size={18} style={{ marginRight: 8 }} />
                  Windows
                </button>
                <button className="os-btn" data-os="mac" onClick={() => handleManualOS('mac')} disabled={loading}>
                  <Apple size={18} style={{ marginRight: 8 }} />
                  Mac
                </button>
                <button className="os-btn" data-os="linux" onClick={() => handleManualOS('linux')} disabled={loading}>
                  <Server size={18} style={{ marginRight: 8 }} />
                  Linux
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Architecture Selection Step */}
        {step === 'arch' && (
          <div className="architecture-selection">
            <h4>Select Architecture:</h4>
            <div className="arch-options">
              {loading ? (
                <p style={{ textAlign: 'center', color: '#64748b' }}>Loading architectures...</p>
              ) : availableArchs.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#64748b' }}>No architectures available for this OS</p>
              ) : (
                availableArchs.map((arch) => (
                  <button
                    key={arch}
                    className={`arch-btn${selectedArch === arch ? ' selected' : ''}`}
                    data-architecture={arch}
                    onClick={() => handleManualArch(arch)}
                    disabled={loading}
                  >
                    {architectureInfo[arch]?.icon || <Cpu size={18} />}
                    <span style={{ marginLeft: 6 }}>{architectureInfo[arch]?.label || arch}</span>
                  </button>
                ))
              )}
            </div>
            <button className="back-btn" type="button" onClick={() => setStep('os')} disabled={loading}>
              <ArrowLeft size={16} style={{ marginRight: 6 }} />
              Back to OS Selection
            </button>
          </div>
        )}

        {/* Download Form Step */}
        {step === 'form' && downloadInfo && (
          <form id="downloadForm" style={{ display: 'block' }} onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="tel"
                id="phoneNumber"
                placeholder="Mobile number"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                disabled={loading}
              />
              <span id="errorMessage" className="error-message" style={{ color: error ? '#f44336' : message?.color }}>{error || message?.text}</span>
            </div>
            <button type="submit" className="submit-btn" disabled={loading}>{loading ? 'Processing...' : 'Start Download'}</button>
            <p className="disclaimer">
              By entering your number, you agree to receive updates and notifications about the software.
              You can opt out anytime.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default DownloadModal; 