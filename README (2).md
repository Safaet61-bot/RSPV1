# Safaet & Rinvi — Wedding Reception Invitation

একটি single-page ডিজিটাল আমন্ত্রণপত্র। কোনো build step নেই, কোনো framework নেই — শুধু static ফাইল।

| ফাইল | কী কাজ |
|---|---|
| `index.html` | পুরো ওয়েবসাইট (HTML + CSS + JS একসাথে) |
| `google-apps-script.gs` | Google Apps Script-এ পেস্ট করার কোড — RSVP গুলো Google Sheet-এ জমা হবে |
| `music.mp3` | *(ঐচ্ছিক)* ব্যাকগ্রাউন্ড মিউজিক। না দিলে মিউজিক বাটন নিজেই লুকিয়ে যায় |

---

# 🚀 A to Z ডিপ্লয় গাইড

সময় লাগবে ~২০ মিনিট। সব ফ্রি।

---

## ধাপ ১ — Google Sheet তৈরি (RSVP যেখানে জমা হবে)

1. ব্রাউজারে যান → **https://sheets.new**
2. উপরে বাম কোণে নাম দিন: `Safaet & Rinvi RSVP`
3. এই ট্যাবটা খোলা রাখুন।

---

## ধাপ ২ — Apps Script বসানো

1. ওই Sheet-এর মেনু থেকে → **Extensions → Apps Script**
2. নতুন ট্যাব খুলবে, ভেতরে `function myFunction() {}` লেখা থাকবে — **পুরোটা মুছে ফেলুন**
3. `google-apps-script.gs` ফাইলের **পুরো কোড** কপি করে ওখানে পেস্ট করুন
4. 💾 **Save** (Ctrl + S)
5. প্রজেক্টের নাম চাইলে দিন: `RSVP Backend`

---

## ধাপ ৩ — Web App হিসেবে Deploy

1. ডান পাশে উপরে নীল **Deploy** বাটন → **New deployment**
2. বাম পাশে ⚙️ (গিয়ার আইকন) → **Web app** সিলেক্ট করুন
3. ঘরগুলো এভাবে পূরণ করুন:
   - **Description** : `v1`
   - **Execute as** : `Me (আপনার জিমেইল)`
   - **Who has access** : `Anyone`  ← ⚠️ খুব গুরুত্বপূর্ণ, "Anyone with Google account" নয়
4. **Deploy** চাপুন
5. **Authorize access** → নিজের জিমেইল সিলেক্ট করুন
6. "Google hasn't verified this app" সতর্কবার্তা আসবে →
   **Advanced** → **Go to RSVP Backend (unsafe)** → **Allow**
   *(এটা আপনার নিজের কোড, তাই নিরাপদ)*
7. শেষে একটা URL দেখাবে, এরকম:
   ```
   https://script.google.com/macros/s/AKfycby........../exec
   ```
   **Copy** করে রাখুন। এটাই দরকারি জিনিস।

✅ পরীক্ষা: ওই URL ব্রাউজারে পেস্ট করে এন্টার দিন। `{"result":"ok","message":"RSVP endpoint is running."}` দেখালে ঠিক আছে।

---

## ধাপ ৪ — URL টা index.html-এ বসান

`index.html` ফাইল খুলুন (Notepad / VS Code), একদম নিচের দিকে খুঁজুন:

```js
const CONFIG = {
  SHEET_URL : "PASTE_YOUR_GOOGLE_SCRIPT_URL_HERE",
```

কোটেশনের ভেতরের লেখাটা মুছে আপনার `/exec` URL বসান:

```js
  SHEET_URL : "https://script.google.com/macros/s/AKfycby........../exec",
```

Save করুন।

> URL না বসালেও ফর্ম কাজ করবে, কিন্তু কিছুই সেভ হবে না।

---

## ধাপ ৫ — GitHub-এ ফাইল আপলোড

1. **https://github.com** → অ্যাকাউন্ট না থাকলে Sign up (ফ্রি)
2. উপরে ডানে **+** → **New repository**
3. **Repository name** : `wedding-invitation`
4. **Public** সিলেক্ট করুন → **Create repository**
5. পরের পেজে **uploading an existing file** লিংকে ক্লিক করুন
6. `index.html`, `google-apps-script.gs`, `README.md` (আর থাকলে `music.mp3`) টেনে ছেড়ে দিন
7. নিচে **Commit changes** চাপুন

---

## ধাপ ৬ — Vercel দিয়ে লাইভ করা

1. **https://vercel.com** → **Sign up** → **Continue with GitHub**
2. ড্যাশবোর্ডে → **Add New…** → **Project**
3. আপনার `wedding-invitation` রিপোর কাছে **Import** চাপুন
4. **Framework Preset** = `Other` ← বাকি সব ঘর খালি রাখুন
5. **Deploy** চাপুন → ~৩০ সেকেন্ড অপেক্ষা
6. 🎉 লিংক পাবেন: `https://wedding-invitation-xxxx.vercel.app`

**সুন্দর নাম চাইলে:** Project → **Settings** → **Domains** → `safaet-rinvi.vercel.app` লিখে **Add**

---

## ধাপ ৭ — পরীক্ষা করুন

1. লিংকটা মোবাইলে খুলুন
2. খাম (envelope) খুলুন → নিচে স্ক্রল করুন
3. RSVP ফর্ম পূরণ করে সাবমিট করুন
4. Google Sheet-এ ফিরে যান → নতুন রো এসেছে কিনা দেখুন ✅

রো না এলে:
- Apps Script-এ **Who has access = Anyone** আছে কিনা দেখুন
- `SHEET_URL` এর শেষে `/exec` আছে কিনা (`/dev` নয়)
- ব্রাউজারে F12 → Console-এ লাল এরর আছে কিনা দেখুন

---

## ধাপ ৮ — শেয়ার করুন

লিংকটা WhatsApp / Messenger / Facebook-এ পাঠিয়ে দিন। সাইটের **"আমন্ত্রণ শেয়ার করুন"** বাটনে চাপলে বাংলা মেসেজসহ লিংক কপি হয়ে যায়।

---

# ✏️ পরে কিছু বদলাতে চাইলে

GitHub-এ গিয়ে ফাইলে ক্লিক → ✏️ পেন্সিল আইকন → এডিট → **Commit changes**।
Vercel নিজে নিজেই ৩০ সেকেন্ডে সাইট আপডেট করে দেবে।

| কী বদলাবেন | কোথায় খুঁজবেন (`index.html`) |
|---|---|
| নাম | `Safaet` / `Rinvi` |
| বাবা-মায়ের নাম | `জাহাঙ্গীর কবীর` |
| তারিখ / সময় / ভেন্যু | `২১ ডিসেম্বর` |
| কাউন্টডাউন | CONFIG-এ `EVENT_DATE` |
| **যোগাযোগ নম্বর** | `01312-721343` (নিচে বিস্তারিত) |

### যোগাযোগ নম্বর বদলানো

`index.html`-এ `01312721343` সার্চ করুন। এক জায়গায় ৩ রকম ফরম্যাট থাকে:

| লাইন | ফরম্যাট | উদাহরণ |
|---|---|---|
| `href="tel:..."` | `+880` + ০ বাদে নম্বর | `+8801712345678` |
| `<a class="num">` | যেভাবে দেখাতে চান | `01712-345678` |
| `href="https://wa.me/..."` | `880` + ০ বাদে নম্বর | `8801712345678` |

**আরেকটা নম্বর যোগ করতে:** "CONTACT" সেকশনে দ্বিতীয় কার্ডটা কমেন্ট করা আছে —
`<!-- ===== দ্বিতীয় নম্বর লাগলে ... -->` খুঁজে কমেন্ট চিহ্ন (`<!--` আর `-->`) সরিয়ে দিন, নাম-নম্বর বসান।

---

# 📋 RSVP গুলো কোথায় দেখবেন

Google Sheet-এর `RSVP` ট্যাবে — কলাম: Timestamp, Name, Phone, Attending, Guests, Side, Message।
ফোন নম্বর বাংলায় লিখলেও শিটে ইংরেজি সংখ্যায় সেভ হবে।

মোবাইলে দেখতে **Google Sheets** অ্যাপ নামিয়ে নিন — নতুন RSVP সাথে সাথেই দেখা যাবে।
