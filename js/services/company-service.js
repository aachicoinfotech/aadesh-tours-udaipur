// js/services/company-service.js
// Aadesh Tours Udaipur - Company Profile & Branding Vault (Phase 3)

import { db } from "../config/firebase-config.js";
import { COLLECTIONS } from "../config/constants.js";
import {
  doc,
  getDoc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// 1. Default Company Profile Fallback (Offline / First Time Use)
export const DEFAULT_COMPANY_PROFILE = {
  companyName: "AADESH TOURS",
  tagline: "Premium Car Rental & Tour Operator",
  ownerName: "Chetan Nath",
  contactNumber: "9602842390",
  altContactNumber: "",
  email: "chetan88@gmail.com",
  officeAddress: "12 NB, Sector 8, Jadav Narsi, Opposite Srinath Travels Udaipur (Raj) 313001",
  gstin: "",
  panNumber: "BUYPN7082C",
  udyamNumber: "UDYAM-RJ-33-0043577",
  sanNumber: "8006230025000629",
  bankDetails: {
    bankName: "Union Bank of India",
    accountHolderName: "Chetan Nath",
    accountNumber: "310102010460967",
    ifscCode: "UBIN0576018",
    branch: "Udaipur Branch"
  },
  upiDetails: {
    upiId: "", // e.g. mobile@upi ya business@icici
    payeeName: "AADESH TOURS"
  },
  invoiceTerms: [
    "Non-GST Invoice (No GST charged).",
    "Toll tax, parking charges, and border permits are payable as per actual receipts.",
    "Driver allowance is applicable for outstation duties and night drives after 10:00 PM.",
    "Garage-to-garage kilometers and time will be computed for final billing calculation.",
    "Subject to Udaipur (Rajasthan) jurisdiction only."
  ],
  logoSrc: "./1000072139.jpg",
  logoBase64: "", // Compressed base64 string
  updatedAt: new Date().toISOString()
};

const PROFILE_DOC_ID = "primary_profile";

/**
 * 2. Get Company Profile from Firestore (with automatic fallback)
 */
export async function getCompanyProfile() {
  try {
    const docRef = doc(db, COLLECTIONS.COMPANY, PROFILE_DOC_ID);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        ...DEFAULT_COMPANY_PROFILE,
        ...docSnap.data(),
        bankDetails: {
          ...DEFAULT_COMPANY_PROFILE.bankDetails,
          ...(docSnap.data().bankDetails || {})
        },
        upiDetails: {
          ...DEFAULT_COMPANY_PROFILE.upiDetails,
          ...(docSnap.data().upiDetails || {})
        }
      };
    } else {
      // First-time setup: Save default profile to database
      await setDoc(docRef, DEFAULT_COMPANY_PROFILE);
      return DEFAULT_COMPANY_PROFILE;
    }
  } catch (error) {
    console.warn("Unable to fetch company profile from Firestore, using offline fallback:", error);
    return DEFAULT_COMPANY_PROFILE;
  }
}

/**
 * 3. Save or Update Company Profile
 * @param {Object} updatedProfile - Full or partial profile fields to update
 */
export async function saveCompanyProfile(updatedProfile) {
  try {
    const docRef = doc(db, COLLECTIONS.COMPANY, PROFILE_DOC_ID);
    const dataToSave = {
      ...updatedProfile,
      updatedAt: new Date().toISOString()
    };

    await setDoc(docRef, dataToSave, { merge: true });
    return { success: true, message: "Company profile updated successfully!" };
  } catch (error) {
    console.error("Failed to save company profile:", error);
    return { success: false, message: error.message };
  }
}

/**
 * 4. Generate Dynamic UPI Payment URL & QR Link for Invoices
 * @param {string} upiId - Beneficiary UPI ID
 * @param {string} payeeName - Beneficiary Name
 * @param {number} amount - Invoice total balance payable
 * @param {string} invoiceNumber - Bill / Invoice reference
 */
export function generateUpiPaymentDetails(upiId, payeeName, amount = 0, invoiceNumber = "") {
  if (!upiId) return { upiUrl: "", qrUrl: "" };

  const cleanName = encodeURIComponent(payeeName || "AADESH TOURS");
  const note = encodeURIComponent(`Bill ${invoiceNumber}`);
  const formattedAmount = Number(amount) > 0 ? Number(amount).toFixed(2) : "";

  // Standard UPI Intent URI scheme
  let upiUrl = `upi://pay?pa=${upiId}&pn=${cleanName}&tn=${note}&cu=INR`;
  if (formattedAmount) {
    upiUrl += `&am=${formattedAmount}`;
  }

  // QR generator (No backend required)
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}`;

  return { upiUrl, qrUrl };
}
```[cite: 1, 2, 3, 6, 8]
