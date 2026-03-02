
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore, collection, addDoc, query, getDocs, doc, setDoc, where, orderBy, Firestore } from "firebase/firestore";
import { getStorage, FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBYJGNDV1Acjxjg5p6bc7SKk2XKErhRA3c",
  authDomain: "dentamaster-4d792.firebaseapp.com",
  projectId: "dentamaster-4d792",
  storageBucket: "dentamaster-4d792.firebasestorage.app",
  messagingSenderId: "509902577769",
  appId: "1:509902577769:web:62272a8b764d8aa47082f8"
};

const CACHE_KEY = 'dm_enterprise_clinics';
const LEADS_CACHE_KEY = 'dm_enterprise_leads';
const MEDIA_CACHE_KEY = 'dm_enterprise_media';
const HIGHLIGHTS_CACHE_KEY = 'dm_public_feed_v3';

let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

const initFirebase = () => {
  try {
    const apps = getApps();
    const app = apps.length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
    storage = getStorage(app);
    return true;
  } catch (error) {
    console.warn("Firebase Init Error:", error);
    return false;
  }
};

// Defer initialization for performance
// initFirebase();

const DEFAULT_CLINICS = [
  {
    id: "demo",
    name: "Demo Dental Elite",
    password: "1234",
    phone: "9810923437",
    referralLink: "https://dentamaster.ai/ref/demo",
    activationKey: "ELITE-2025",
    walletBalance: 11000,
    scanCount: 0,
    baseCostPerScan: 150,
    facilitationCharge: 50,
    tier: "ELITE"
  }
];

const getDb = () => {
  if (!db) initFirebase();
  return db;
};

const getStorageRef = () => {
  if (!storage) initFirebase();
  return storage;
};

export const saveClinic = async (clinic: any) => {
  const localRaw = localStorage.getItem(CACHE_KEY);
  let clinics = localRaw ? JSON.parse(localRaw) : [...DEFAULT_CLINICS];
  clinics = clinics.filter((c: any) => c.id !== clinic.id);
  clinics.push(clinic);
  localStorage.setItem(CACHE_KEY, JSON.stringify(clinics));

  const firestore = getDb();
  if (!firestore) return;
  try {
    await setDoc(doc(firestore, "clinics", clinic.id), clinic);
  } catch (e) {}
};

export const fetchAllClinics = async () => {
  const localRaw = localStorage.getItem(CACHE_KEY);
  let clinics = localRaw ? JSON.parse(localRaw) : [...DEFAULT_CLINICS];
  
  const firestore = getDb();
  if (!firestore) return clinics;
  
  try {
    const snapshot = await getDocs(query(collection(firestore, "clinics")));
    const fireData = snapshot.docs.map(doc => doc.data());
    const merged = [...fireData];
    clinics.forEach((lc: any) => {
      if (!merged.find(mc => mc.id === lc.id)) merged.push(lc);
    });
    localStorage.setItem(CACHE_KEY, JSON.stringify(merged));
    return merged;
  } catch (e) { return clinics; }
};

export const fetchLeads = async (clinicId: string) => {
  const firestore = getDb();
  if (!firestore) {
    const local = localStorage.getItem(LEADS_CACHE_KEY);
    return local ? JSON.parse(local).filter((l:any) => l.clinicId === clinicId) : [];
  }
  try {
    const q = query(
      collection(firestore, "leads"), 
      where("clinicId", "==", clinicId),
      orderBy("timestamp", "desc")
    );
    const snapshot = await getDocs(q);
    const leads = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    localStorage.setItem(LEADS_CACHE_KEY, JSON.stringify(leads));
    return leads;
  } catch (e) { 
    console.error("Fetch Leads Error:", e);
    const local = localStorage.getItem(LEADS_CACHE_KEY);
    return local ? JSON.parse(local).filter((l:any) => l.clinicId === clinicId) : [];
  }
};

export const saveLead = async (lead: any) => {
  const local = localStorage.getItem(LEADS_CACHE_KEY) || "[]";
  const leads = JSON.parse(local);
  const newLead = { ...lead, timestamp: new Date().toISOString() };
  leads.unshift(newLead);
  localStorage.setItem(LEADS_CACHE_KEY, JSON.stringify(leads.slice(0, 50)));

  const firestore = getDb();
  if (!firestore) return;
  try {
    await addDoc(collection(firestore, "leads"), newLead);
  } catch (e) {
    console.error("Save Lead Firestore Error:", e);
  }
};

export const saveMediaItem = async (clinicId: string, mediaItem: any) => {
  const local = localStorage.getItem(MEDIA_CACHE_KEY) || "[]";
  const media = JSON.parse(local);
  const newItem = { ...mediaItem, clinicId, timestamp: new Date().toISOString() };
  media.unshift(newItem);
  localStorage.setItem(MEDIA_CACHE_KEY, JSON.stringify(media.slice(0, 100)));

  const firestore = getDb();
  if (!firestore) return;
  try {
    await addDoc(collection(firestore, "media"), newItem);
  } catch (e) {
    console.error("Save Media Firestore Error:", e);
  }
};

export const fetchMediaItems = async (clinicId: string) => {
  const firestore = getDb();
  if (!firestore) {
    const local = localStorage.getItem(MEDIA_CACHE_KEY);
    return local ? JSON.parse(local).filter((m: any) => m.clinicId === clinicId) : [];
  }
  try {
    const q = query(
      collection(firestore, "media"),
      where("clinicId", "==", clinicId),
      orderBy("timestamp", "desc")
    );
    const snapshot = await getDocs(q);
    const media = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    localStorage.setItem(MEDIA_CACHE_KEY, JSON.stringify(media));
    return media;
  } catch (e) {
    console.error("Fetch Media Error:", e);
    const local = localStorage.getItem(MEDIA_CACHE_KEY);
    return local ? JSON.parse(local).filter((m: any) => m.clinicId === clinicId) : [];
  }
};

export const saveHighlight = async (highlight: any) => {
  const local = localStorage.getItem(HIGHLIGHTS_CACHE_KEY) || "[]";
  const highlights = JSON.parse(local);
  const newHighlight = { ...highlight, timestamp: new Date().toISOString() };
  highlights.unshift(newHighlight);
  localStorage.setItem(HIGHLIGHTS_CACHE_KEY, JSON.stringify(highlights.slice(0, 50)));

  const firestore = getDb();
  if (!firestore) return;
  try {
    await addDoc(collection(firestore, "highlights"), newHighlight);
  } catch (e) {
    console.error("Save Highlight Firestore Error:", e);
  }
};

export const fetchHighlights = async () => {
  const firestore = getDb();
  if (!firestore) {
    const local = localStorage.getItem(HIGHLIGHTS_CACHE_KEY);
    return local ? JSON.parse(local) : [];
  }
  try {
    const q = query(
      collection(firestore, "highlights"),
      orderBy("timestamp", "desc")
    );
    const snapshot = await getDocs(q);
    const highlights = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    localStorage.setItem(HIGHLIGHTS_CACHE_KEY, JSON.stringify(highlights));
    return highlights;
  } catch (e) {
    console.error("Fetch Highlights Error:", e);
    const local = localStorage.getItem(HIGHLIGHTS_CACHE_KEY);
    return local ? JSON.parse(local) : [];
  }
};
