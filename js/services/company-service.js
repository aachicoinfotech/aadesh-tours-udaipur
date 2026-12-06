// js/services/company-service.js
// Aadesh Tours Udaipur - Company Profile & Bank / Payment Config

import { db } from "../config/firebase-config.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const COMPANY_DOC_REF = doc(db, "settings", "company_profile");
export const LOCAL_COMPANY_STORAGE_KEY = "aadesh_company_profile";

export const DEFAULT_COMPANY_PROFILE = {
  companyName: "AADESH TOURS",
  proprietorName: "Chetan Nath",
  tagline: "Safe & Reliable Tour & Travel Services",
  address: "12 NB, Sector 8, Jadav Narsi, Opposite Srinath Travels Udaipur (Raj) 313001",
  contactNumber: "9602842390",
  email: "chetan88@gmail.com",
  panNumber: "BUYPN7082C",
  udyamNumber: "UDYAM-RJ-33-0043577",
  sanNumber: "8006230025000629",
  gstin: "",
  logoSrc: "1000072139.jpg",
  bankDetails: {
    bankName: "Union Bank of India",
    accountNumber: "310102010460967",
    ifscCode: "UBIN0576018",
    accountHolderName: "AADESH TOURS"
  },
  upiDetails: {
    upiId: ""
  },
  invoiceTerms: [
    "Non-GST Invoice (No GST charged).",
    "Subject to Udaipur Jurisdiction only.",
    "Payment should be made against invoice within due date."
  ]
};

function readLocalCompanyProfile() {
  try {
    const raw = localStorage.getItem(LOCAL_COMPANY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_COMPANY_PROFILE,
      ...parsed,
      bankDetails: {
        ...DEFAULT_COMPANY_PROFILE.bankDetails,
        ...(parsed.bankDetails || {})
      },
      upiDetails: {
        ...DEFAULT_COMPANY_PROFILE.upiDetails,
        ...(parsed.upiDetails || {})
      }
    };
  } catch (err) {
    console.warn("Failed reading local company profile:", err);
    return null;
  }
}

export async function getCompanyProfile() {
  const localProfile = readLocalCompanyProfile();

  try {
    const snap = await getDoc(COMPANY_DOC_REF);
    if (snap.exists()) {
      const remote = snap.data();
      return {
        ...DEFAULT_COMPANY_PROFILE,
        ...(localProfile || {}),
        ...remote,
        bankDetails: {
          ...DEFAULT_COMPANY_PROFILE.bankDetails,
          ...(localProfile?.bankDetails || {}),
          ...(remote.bankDetails || {})
        },
        upiDetails: {
          ...DEFAULT_COMPANY_PROFILE.upiDetails,
          ...(localProfile?.upiDetails || {}),
          ...(remote.upiDetails || {})
        }
      };
    }
  } catch (error) {
    console.warn("Using local/default company profile:", error);
  }

  return localProfile || { ...DEFAULT_COMPANY_PROFILE };
}

export async function saveCompanyProfile(profileData) {
  const merged = {
    ...DEFAULT_COMPANY_PROFILE,
    ...profileData,
    bankDetails: {
      ...DEFAULT_COMPANY_PROFILE.bankDetails,
      ...(profileData.bankDetails || {})
    },
    upiDetails: {
      ...DEFAULT_COMPANY_PROFILE.upiDetails,
      ...(profileData.upiDetails || {})
    },
    updatedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(LOCAL_COMPANY_STORAGE_KEY, JSON.stringify(merged));
  } catch (err) {
    console.warn("Unable to save company profile in localStorage:", err);
  }

  try {
    await setDoc(COMPANY_DOC_REF, merged, { merge: true });
    return { success: true, message: "Company profile updated successfully!", data: merged };
  } catch (error) {
    console.warn("Firestore save fallback to local:", error);
    return { success: true, message: "Company profile saved locally.", data: merged };
  }
}

export function generateUpiPaymentDetails(upiId, payeeName = "AADESH TOURS", amount = 0, invoiceNumber = "") {
  const cleanUpi = (upiId || "").trim();
  const cleanAmount = Number(amount) > 0 ? Number(amount).toFixed(2) : "";
  const note = invoiceNumber ? `Invoice ${invoiceNumber}` : "Aadesh Tours";

  if (!cleanUpi) {
    return {
      upiId: "",
      upiUri: "",
      amount: cleanAmount,
      note
    };
  }

  const params = new URLSearchParams({
    pa: cleanUpi,
    pn: payeeName,
    tn: note
  });
  if (cleanAmount) {
    params.set("am", cleanAmount);
    params.set("cu", "INR");
  }

  return {
    upiId: cleanUpi,
    upiUri: `upi://pay?${params.toString()}`,
    amount: cleanAmount,
    note
  };
}
