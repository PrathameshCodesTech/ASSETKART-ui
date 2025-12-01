import React, { useState } from 'react';
import toast from 'react-hot-toast';
import kycService from '../services/kycService';

const Step3KYC = ({ onNext, onPrevious }) => {
  const [subStep, setSubStep] = useState(1); // 1: Aadhaar, 2: PAN, 3: Bank
  const [loading, setLoading] = useState(false);
  const [retriesLeft, setRetriesLeft] = useState(5);

  // Aadhaar
// Aadhaar
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [yob, setYob] = useState('');
  const [fullName, setFullName] = useState('');
  const [pincode, setPincode] = useState('');  // 👈 ADD THIS
  const [aadhaarVerified, setAadhaarVerified] = useState(false);

  // PAN
  const [panNumber, setPanNumber] = useState('');
  const [panVerified, setPanVerified] = useState(false);
  const [panAadhaarLinked, setPanAadhaarLinked] = useState(false);

  // Bank
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [bankVerified, setBankVerified] = useState(false);

  // ==================== ICONS ====================
  const renderIcon = (iconName) => {
    const icons = {
      document: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 2V8H20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      lock: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="11" width="18" height="11" rx="2" strokeWidth="2"/>
          <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" strokeWidth="2"/>
        </svg>
      ),
      warning: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M10.29 3.86L1.82 18C1.64537 18.3024 1.55296 18.6453 1.55199 18.9945C1.55101 19.3437 1.64151 19.6871 1.81445 19.9905C1.98738 20.2939 2.23675 20.5467 2.53773 20.7239C2.83871 20.901 3.18082 20.9962 3.53 21H20.47C20.8192 20.9962 21.1613 20.901 21.4623 20.7239C21.7633 20.5467 22.0126 20.2939 22.1856 19.9905C22.3585 19.6871 22.449 19.3437 22.448 18.9945C22.447 18.6453 22.3546 18.3024 22.18 18L13.71 3.86C13.5317 3.56611 13.2807 3.32312 12.9812 3.15448C12.6817 2.98585 12.3437 2.89725 12 2.89725C11.6563 2.89725 11.3183 2.98585 11.0188 3.15448C10.7193 3.32312 10.4683 3.56611 10.29 3.86V3.86Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 9V13M12 17H12.01" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      card: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="1" y="4" width="22" height="16" rx="2" strokeWidth="2"/>
          <path d="M1 10H23" strokeWidth="2"/>
        </svg>
      ),
      check: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M20 6L9 17L4 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      bank: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 21H21M3 10H21M5 6L12 3L19 6M4 10V21M8 10V21M12 10V21M16 10V21M20 10V21" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      money: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" strokeWidth="2"/>
          <path d="M12 6V12L16 14" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      skip: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M5 4L19 12L5 20V4Z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M19 5V19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    };
    return icons[iconName] || null;
  };

  // ==================== AADHAAR ====================
  // ==================== AADHAAR ====================
  // ==================== AADHAAR ====================
  const handleAadhaarUpload = async () => {
    // Validation checks
    if (!aadhaarFile) {
      toast.error('📄 Please select an Aadhaar PDF file');
      return;
    }

    if (!yob || yob.length !== 4) {
      toast.error('📅 Please enter your Year of Birth (4 digits, e.g., 2002)');
      return;
    }

    if (!fullName || fullName.trim().length < 3) {
      toast.error('👤 Please enter your Full Name (minimum 3 characters)');
      return;
    }

    if (aadhaarFile.size > 5 * 1024 * 1024) {
      toast.error('📦 File size exceeds 5MB limit. Please compress or re-download your eAadhaar.');
      return;
    }

    setLoading(true);
    try {
      const response = await kycService.uploadAadhaar(aadhaarFile, yob, fullName, pincode);

      if (response.success) {
        toast.success('✅ Aadhaar verified successfully! Name and DOB validated.', {
          duration: 4000,
          icon: '🎉',
        });
        setAadhaarVerified(true);
        setSubStep(2);
      }
    } catch (error) {
      const errorMsg = error.message || error.errors?.pdf_file?.[0] || 'Verification failed';

      // 1. RETRY LIMIT EXCEEDED
      if (error.error === 'retry_limit_exceeded') {
        toast.error(
          `⏱️ Too Many Attempts\n\n${error.message}\n\nPlease wait ${error.retry_after || 10} minutes before trying again.`,
          {
            duration: 8000,
            style: {
              background: '#fff3cd',
              color: '#856404',
              border: '1px solid #ffc107',
            },
          }
        );
        setRetriesLeft(0);
      }
      
      // 2. PDF UNLOCK FAILED (Wrong Password)
      else if (
        errorMsg.includes('unlock') ||
        errorMsg.includes('password') ||
        errorMsg.includes('Could not unlock PDF')
      ) {
        toast.error(
          `🔒 PDF Unlock Failed\n\nYour eAadhaar PDF is password-protected.\n\n✓ Try Year of Birth (YYYY format)\n✓ OR try your 6-digit Pincode\n✓ Ensure YOB matches your Aadhaar card`,
          {
            duration: 10000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '16px',
              borderRadius: '8px',
            },
          }
        );
      }
      
      // 3. INVALID PDF
      else if (
        errorMsg.includes('Invalid eAadhaar PDF') ||
        errorMsg.includes('Incorrect PDF') ||
        errorMsg.includes('signature')
      ) {
        toast.error(
          `📄 Invalid Aadhaar Document\n\nPlease upload a valid eAadhaar PDF:\n\n✓ Download from: myaadhaar.uidai.gov.in\n✓ Use original PDF (not scanned copy)\n✓ Ensure file is not corrupted`,
          {
            duration: 10000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '16px',
              borderRadius: '8px',
            },
          }
        );
      }
      
      // 4. NAME MISMATCH
      else if (errorMsg.includes('Name mismatch') || errorMsg.includes('name') && errorMsg.includes('match')) {
        // Extract names from error message
        const profileNameMatch = errorMsg.match(/profile name '([^']+)'/);
        const aadhaarNameMatch = errorMsg.match(/Aadhaar name '([^']+)'/);
        
        const profileName = profileNameMatch ? profileNameMatch[1] : 'Unknown';
        const aadhaarName = aadhaarNameMatch ? aadhaarNameMatch[1] : 'Unknown';
        
        toast.error(
          `❌ Name Validation Failed\n\nProfile Name: "${profileName}"\nAadhaar Name: "${aadhaarName}"\n\n💡 What to do:\n✓ Update your profile name to match Aadhaar\n✓ OR upload the correct Aadhaar PDF`,
          {
            duration: 12000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '16px',
              borderRadius: '8px',
              maxWidth: '500px',
            },
          }
        );
      }
      
      // 5. DOB MISMATCH
      else if (errorMsg.includes('Date of birth') || errorMsg.includes('DOB')) {
        toast.error(
          `❌ Date of Birth Mismatch\n\nYour profile DOB doesn't match Aadhaar DOB.\n\n💡 What to do:\n✓ Update your profile DOB to match Aadhaar\n✓ Ensure you're 18+ years old`,
          {
            duration: 10000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '16px',
              borderRadius: '8px',
            },
          }
        );
      }
      
      // 6. CONNECTION ERROR
      else if (errorMsg.includes('Connection') || errorMsg.includes('Network') || errorMsg.includes('timeout')) {
        toast.error(
          `🌐 Network Error\n\nCould not connect to verification service.\n\n✓ Check your internet connection\n✓ Try again in a few moments`,
          {
            duration: 6000,
            style: {
              background: '#fff3cd',
              color: '#856404',
              border: '1px solid #ffc107',
            },
          }
        );
      }
      
      // 7. API ERROR
      else if (errorMsg.includes('API Error') || errorMsg.includes('422') || errorMsg.includes('500')) {
        toast.error(
          `⚠️ Verification Service Error\n\nThe verification service encountered an error.\n\n✓ Try again in a few minutes\n✓ If issue persists, contact support`,
          {
            duration: 8000,
            style: {
              background: '#fff3cd',
              color: '#856404',
              border: '1px solid #ffc107',
            },
          }
        );
      }
      
      // 8. GENERIC ERROR
      else {
        toast.error(
          `❌ Verification Failed\n\n${errorMsg}\n\nPlease try again or contact support if the issue persists.`,
          {
            duration: 8000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '1px solid #dc3545',
            },
          }
        );
      }

      // Update retries left if available
      if (error.retries_left !== undefined) {
        setRetriesLeft(error.retries_left);
      }
    } finally {
      setLoading(false);
    }
  };

  // ==================== PAN ====================
  // ==================== PAN ====================
  // ==================== PAN ====================
  const handlePANVerify = async () => {
    // Validation
    if (!panNumber || panNumber.length !== 10) {
      toast.error(
        `❌ Invalid PAN Number\n\nPAN must be 10 characters:\n✓ 5 letters (uppercase)\n✓ 4 digits\n✓ 1 letter\n\nExample: ABCDE1234F`,
        {
          duration: 6000,
          style: {
            background: '#fff',
            color: '#dc3545',
            border: '1px solid #dc3545',
          },
        }
      );
      return;
    }

    setLoading(true);
    try {
      const response = await kycService.verifyPAN(panNumber);

      if (response.success) {
        toast.success('✅ PAN verified successfully! Name validated against Aadhaar.', {
          duration: 4000,
          icon: '🎉',
        });
        setPanVerified(true);
        setPanAadhaarLinked(response.data?.aadhaar_linked || false);
        
        // Show PAN-Aadhaar linking warning
        if (!response.data?.aadhaar_linked) {
          toast(
            `⚠️ PAN-Aadhaar Not Linked\n\nYour PAN is verified but not linked to Aadhaar.\n\n✓ You can proceed for now\n✓ Link them at: incometax.gov.in\n✓ Linking improves compliance`,
            {
              duration: 10000,
              icon: '⚠️',
              style: {
                background: '#fff8e1',
                color: '#ff9800',
                border: '2px solid #ff9800',
                padding: '16px',
                borderRadius: '8px',
              },
            }
          );
        }
        
        // Show backend warning if present
        if (response.warning) {
          toast(response.warning, { 
            duration: 6000, 
            icon: '⚠️',
            style: {
              background: '#fff8e1',
              color: '#ff9800',
            },
          });
        }
        
        setSubStep(3);
      }
    } catch (error) {
      const errorMsg = error.message || 'PAN verification failed';
      
      // 1. NAME MISMATCH
      if (errorMsg.includes('mismatch') || errorMsg.includes('name') && errorMsg.includes('match')) {
        // Extract names
        const panNameMatch = errorMsg.match(/PAN name '([^']+)'/);
        const aadhaarNameMatch = errorMsg.match(/Aadhaar name '([^']+)'/);
        
        const panName = panNameMatch ? panNameMatch[1] : 'Unknown';
        const aadhaarName = aadhaarNameMatch ? aadhaarNameMatch[1] : 'Unknown';
        
        toast.error(
          `❌ PAN Name Mismatch\n\nPAN Name: "${panName}"\nAadhaar Name: "${aadhaarName}"\n\n💡 What to do:\n✓ Ensure PAN is linked to Aadhaar\n✓ Link at: incometax.gov.in/iec/foportal/\n✓ Names must match exactly`,
          {
            duration: 12000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '16px',
              borderRadius: '8px',
              maxWidth: '500px',
            },
          }
        );
      }
      
      // 2. PAN NOT FOUND
      else if (errorMsg.includes('not found') || errorMsg.includes('invalid')) {
        toast.error(
          `❌ PAN Not Found\n\nThis PAN is not registered with Income Tax Department.\n\n✓ Check if you entered correct PAN\n✓ Ensure PAN is active\n✓ Contact Income Tax helpline if needed`,
          {
            duration: 10000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '16px',
              borderRadius: '8px',
            },
          }
        );
      }
      
      // 3. AADHAAR NOT VERIFIED
      else if (errorMsg.includes('Aadhaar') && errorMsg.includes('first')) {
        toast.error(
          `⚠️ Aadhaar Required\n\nPlease verify your Aadhaar before verifying PAN.\n\nGo back to Step 1 and complete Aadhaar verification.`,
          {
            duration: 6000,
            style: {
              background: '#fff3cd',
              color: '#856404',
              border: '1px solid #ffc107',
            },
          }
        );
      }
      
      // 4. GENERIC ERROR
      else {
        toast.error(
          `❌ PAN Verification Failed\n\n${errorMsg}\n\nPlease check your PAN number and try again.`,
          {
            duration: 8000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '1px solid #dc3545',
            },
          }
        );
      }
    } finally {
      setLoading(false);
    }
  };
  // ==================== BANK ====================
  // ==================== BANK ====================
  // ==================== BANK ====================
  const handleBankVerify = async () => {
    // Validation
    if (!accountNumber || !ifscCode) {
      toast.error('🏦 Please enter both account number and IFSC code');
      return;
    }

    if (ifscCode.length !== 11) {
      toast.error(
        `❌ Invalid IFSC Code\n\nIFSC must be 11 characters:\n✓ 4 letters (bank code)\n✓ 0 (zero)\n✓ 6 alphanumeric (branch code)\n\nExample: HDFC0001234`,
        {
          duration: 6000,
          style: {
            background: '#fff',
            color: '#dc3545',
            border: '1px solid #dc3545',
          },
        }
      );
      return;
    }

    setLoading(true);
    try {
      const response = await kycService.verifyBank(accountNumber, ifscCode);

      if (response.success) {
        toast.success('✅ Bank account verified successfully! Account holder name validated.', {
          duration: 4000,
          icon: '🎉',
        });
        setBankVerified(true);
        onNext();
      }
    } catch (error) {
      const errorMsg = error.message || 'Bank verification failed';
      
      // 1. NAME MISMATCH
      if (errorMsg.includes('mismatch') || errorMsg.includes('name') && errorMsg.includes('match')) {
        // Extract names
        const bankNameMatch = errorMsg.match(/Account holder name '([^']+)'/);
        const aadhaarNameMatch = errorMsg.match(/Aadhaar name '([^']+)'/);
        
        const bankName = bankNameMatch ? bankNameMatch[1] : 'Unknown';
        const aadhaarName = aadhaarNameMatch ? aadhaarNameMatch[1] : 'Unknown';
        
        toast.error(
          `❌ Account Holder Name Mismatch\n\nBank Account Name: "${bankName}"\nAadhaar Name: "${aadhaarName}"\n\n💡 What to do:\n✓ Use account in YOUR name only\n✓ Account holder must match Aadhaar\n✓ Joint accounts may not work`,
          {
            duration: 12000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '16px',
              borderRadius: '8px',
              maxWidth: '500px',
            },
          }
        );
      }
      
      // 2. ACCOUNT NOT FOUND
      else if (errorMsg.includes('not exist') || errorMsg.includes('invalid') || errorMsg.includes('not found')) {
        toast.error(
          `❌ Account Not Found\n\nThis bank account doesn't exist or is invalid.\n\n✓ Double-check account number\n✓ Verify IFSC code\n✓ Ensure account is active`,
          {
            duration: 10000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '16px',
              borderRadius: '8px',
            },
          }
        );
      }
      
      // 3. AADHAAR NOT VERIFIED
      else if (errorMsg.includes('Aadhaar') && errorMsg.includes('first')) {
        toast.error(
          `⚠️ Aadhaar Required\n\nPlease verify your Aadhaar before adding bank account.\n\nGo back to Step 1 and complete Aadhaar verification.`,
          {
            duration: 6000,
            style: {
              background: '#fff3cd',
              color: '#856404',
              border: '1px solid #ffc107',
            },
          }
        );
      }
      
      // 4. GENERIC ERROR
      else {
        toast.error(
          `❌ Bank Verification Failed\n\n${errorMsg}\n\nPlease check your account details and try again.`,
          {
            duration: 8000,
            style: {
              background: '#fff',
              color: '#dc3545',
              border: '1px solid #dc3545',
            },
          }
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSkipBank = async () => {
    try {
      await kycService.skipBank();
      toast.success('Bank verification skipped. You can add it later.');
      onNext(); // Complete KYC without bank
    } catch (error) {
      toast.error('Failed to skip bank verification');
    }
  };

  // ==================== RENDER ====================
  return (
    <div className="step-form">
      {/* Sub-step Progress */}
      <div className="kyc-substep-progress">
        <div className={`substep-indicator ${subStep >= 1 ? 'active' : ''}`}>
          <span>1</span>
          <label>Aadhaar</label>
        </div>
        <div className="substep-line"></div>
        <div className={`substep-indicator ${subStep >= 2 ? 'active' : ''}`}>
          <span>2</span>
          <label>PAN</label>
        </div>
        <div className="substep-line"></div>
        <div className={`substep-indicator ${subStep >= 3 ? 'active' : ''}`}>
          <span>3</span>
          <label>Bank</label>
        </div>
      </div>

      {/* ==================== SUB-STEP 1: AADHAAR ==================== */}
      {/* ==================== SUB-STEP 1: AADHAAR ==================== */}
      {subStep === 1 && (
        <div className="kyc-substep">
          <h3>Upload Aadhaar Card</h3>
          <p className="form-subtitle">Please upload your eAadhaar PDF file and provide details</p>
          
          {/* NEW: Validation Info Box */}
         {/* NEW: Validation Info Box */}
          <div className="validation-info-box">
            <p><strong>📋 Important:</strong></p>
            <ul>
              <li>Upload eAadhaar PDF downloaded from UIDAI official website</li>
              <li>Year of Birth (YOB) is used to unlock password-protected PDFs</li>
              <li>Your Aadhaar name and DOB will be validated against your profile</li>
              <li>Ensure your profile name matches your Aadhaar card exactly</li>
            </ul>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name (as on Aadhaar) *</label>
              <input
                type="text"
                placeholder="Enter full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>Year of Birth *</label>
              <input
                type="text"
                placeholder="YYYY (e.g., 1990)"
                value={yob}
                onChange={(e) => setYob(e.target.value.replace(/\D/g, ''))}
                maxLength="4"
                disabled={loading}
              />
            </div>

            {/* 👇 ADD THIS NEW FIELD */}
            <div className="form-group">
              <label>Pincode (if YOB doesn't work)</label>
              <input
                type="text"
                placeholder="6-digit pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                maxLength="6"
                disabled={loading}
              />
              <small className="form-helper-text">
                Optional: Some eAadhaar PDFs use pincode as password
              </small>
            </div>
          </div>

         

          <div className="form-group">
            <label>Aadhaar PDF File *</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setAadhaarFile(e.target.files[0])}
              disabled={loading || retriesLeft === 0}
            />
            {aadhaarFile && (
              <span className="file-name">{aadhaarFile.name}</span>
            )}
          </div>

          <div className="info-box">
            <p className="info-item">
              {renderIcon('document')} Upload eAadhaar PDF (Max 5MB)
            </p>
            <p className="info-item">
              {renderIcon('lock')} Your data is encrypted and secure
            </p>
            {retriesLeft < 5 && retriesLeft > 0 && (
              <p className="info-item retry-warning">
                {renderIcon('warning')} Retries left: {retriesLeft}
              </p>
            )}
            {retriesLeft === 0 && (
              <p className="info-item retry-error">
                {renderIcon('warning')} Maximum retries reached. Please try again after 10 minutes.
              </p>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={onPrevious} disabled={loading}>
              Previous
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={handleAadhaarUpload}
              disabled={loading || !aadhaarFile || !yob || !fullName || retriesLeft === 0}
            >
              {loading ? 'Verifying...' : 'Verify Aadhaar'}
            </button>
          </div>
        </div>
      )}

      {/* ==================== SUB-STEP 2: PAN ==================== */}
      {/* ==================== SUB-STEP 2: PAN ==================== */}
      {subStep === 2 && (
        <div className="kyc-substep">
          <h3>Verify PAN Card</h3>
          <p className="form-subtitle">Enter your PAN card number</p>
          
          {/* NEW: Validation Info Box */}
          <div className="validation-info-box">
            <p><strong>📋 Validation Check:</strong></p>
            <ul>
              <li>Your PAN name will be validated against your Aadhaar name</li>
              <li>We'll also check if your PAN is linked to your Aadhaar</li>
              <li>If not linked, you'll receive a warning but can still proceed</li>
            </ul>
          </div>

          <div className="form-group">
            <label>PAN Number *</label>
            <input
              type="text"
              placeholder="ABCDE1234F"
              value={panNumber}
              onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
              maxLength="10"
              disabled={loading}
              style={{ textTransform: 'uppercase' }}
            />
          </div>

          <div className="info-box">
            <p className="info-item">
              {renderIcon('card')} Enter 10-character PAN number
            </p>
            <p className="info-item">
              {renderIcon('check')} Will be verified with Income Tax Department
            </p>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setSubStep(1)} disabled={loading}>
              Previous
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={handlePANVerify}
              disabled={loading || panNumber.length !== 10}
            >
              {loading ? 'Verifying...' : 'Verify PAN'}
            </button>
          </div>
        </div>
      )}

      {/* ==================== SUB-STEP 3: BANK ==================== */}
      {/* ==================== SUB-STEP 3: BANK ==================== */}
      {subStep === 3 && (
        <div className="kyc-substep">
          <h3>Verify Bank Account (Optional)</h3>
          <p className="form-subtitle">Add your bank account for withdrawals</p>
          
          {/* NEW: Validation Info Box */}
          <div className="validation-info-box">
            <p><strong>🏦 Account Validation:</strong></p>
            <ul>
              <li>Account holder name must match your Aadhaar name</li>
              <li>Only accounts in your name will be accepted</li>
              <li>This step is optional - you can skip and add later</li>
            </ul>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Account Number</label>
              <input
                type="text"
                placeholder="1234567890"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>IFSC Code</label>
              <input
                type="text"
                placeholder="SBIN0001234"
                value={ifscCode}
                onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
                maxLength="11"
                disabled={loading}
                style={{ textTransform: 'uppercase' }}
              />
            </div>
          </div>

          <div className="info-box">
            <p className="info-item">
              {renderIcon('bank')} Bank verification is optional
            </p>
            <p className="info-item">
              {renderIcon('money')} Required for investment withdrawals
            </p>
            <p className="info-item">
              {renderIcon('skip')} You can skip and add later
            </p>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => setSubStep(2)} disabled={loading}>
              Previous
            </button>
            <button
              type="button"
              className="btn-tertiary"
              onClick={handleSkipBank}
              disabled={loading}
            >
              Skip for Now
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={handleBankVerify}
              disabled={loading || !accountNumber || !ifscCode}
            >
              {loading ? 'Verifying...' : 'Verify Bank'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Step3KYC;