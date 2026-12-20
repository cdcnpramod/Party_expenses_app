// Firebase details for the Get-together 2026 party expenses app.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAYCrWjUrq2x3SFmAqF4OodewPnxpTiqMA",
  authDomain: "get-together-2026.firebaseapp.com",
  databaseURL: "https://get-together-2026-default-rtdb.firebaseio.com",
  projectId: "get-together-2026",
  appId: "1:272367387025:web:c9ee030d11a03870069a30"
};

// Admin accounts must already exist in Firebase Authentication (Email/Password).
// This list controls the app UI; Firebase Realtime Database Rules enforce access.
window.ADMIN_EMAILS = [
  "pramodnanda73@gmail.com",
  "sahoo.brilliant@gmail.com"
];

// Backward compatibility with older versions of index.html.
window.ADMIN_EMAIL = window.ADMIN_EMAILS.join(",");

// Short display names for admins (shown in Created By / Edited By / Updated By history).
window.ADMIN_NAMES = {
  "pramodnanda73@gmail.com": "Pramod",
  "sahoo.brilliant@gmail.com": "Babu"
};
