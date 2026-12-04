/* =====================================================================
   NAZATUL 🍃'S INSTAGRAM  (@lembayung.atul)
   This one file is shown on ALL SIX phones. Edit it here only, once.

   ADDING A PICTURE
   1. Upload the picture into this repository (Add file > Upload files).
      Name it simply, all lowercase, no spaces, e.g. rendang.jpg
   2. Find the empty  "img": ""  next to the "idea" that describes it.
   3. Type the name inside the quotes:  "img": "rendang.jpg"
   4. Commit changes. Wait 2 minutes. All six phones update.
   Profile picture goes in "pic". A highlight circle uses its first picture
   automatically ("cover" only if you want a different one).

   "idea" is a note for you. Readers never see it.
   ===================================================================== */

PSB_IG("atul", {

  // ---------- PROFILE ----------
  user: {
    "handle": "lembayung.atul",
    "name": "Nazatul 🍃",
    "pic": "https://images.pexels.com/photos/13106042/pexels-photo-13106042.jpeg?auto=compress&cs=tinysrgb&w=400",
    "pic_idea": "Tiada gambar / gambar buku / gambar bunga / gambar ubat (bakal doktor)",
    "bio": "🩺",
    "followers": 188,
    "following": 9,
    "highlights": [   // the circles under the bio
      {"title": "Langit", "cover": "", "frames": [
        {"text": "🌻", "img": "https://images.pexels.com/photos/7501539/pexels-photo-7501539.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar langit biru"},
        {"text": "🌧️", "img": "https://images.pexels.com/photos/17845885/pexels-photo-17845885.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar langit hujan"},
        {"text": "", "img": "https://images.pexels.com/photos/6034629/pexels-photo-6034629.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar langit senja"},
      ]},
      {"title": "💊🩺", "cover": "", "frames": [
        {"text": "", "img": "https://images.pexels.com/photos/33474165/pexels-photo-33474165.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar lab coat"},
        {"text": "", "img": "https://images.pexels.com/photos/9574330/pexels-photo-9574330.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar ubat"},
        {"text": "", "img": "https://images.pexels.com/photos/37065064/pexels-photo-37065064.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar assignment / buku belajar"},
        {"text": "", "img": "https://images.pexels.com/photos/9243553/pexels-photo-9243553.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar penunu bunsen / bikar / tabung uji"},
        {"text": "", "img": "https://images.pexels.com/photos/39256799/pexels-photo-39256799.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar jenis-jenis jahitan (medical)"},
      ]},
    ]
  },

  // ---------- STORIES (the ring around the profile picture) ----------
  stories: [
    {"text": "", "img": "https://images.pexels.com/photos/30067522/pexels-photo-30067522.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar langit merah-merah atau ungu-ungu", "time": "10h"},
  ],

  // ---------- POSTS (newest first) ----------
  posts: [
    {
      "img": "https://images.pexels.com/photos/33305958/pexels-photo-33305958.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar langit cantik dari balkoni kolej",
      "caption": "🌇",
      "time": "6 days ago",
      "likes": ["jebat"], "extra": 53,
      "comments": [
        {"by": "anggun", "t": "Cantik betul gambarnya", "time": "6d"},
        {"by": "bulan", "t": "Kak Atul ambil gambar guna apa", "time": "6d"},
        {"by": "atul", "t": "@sate_bulan Telefon je", "time": "6d"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/6608508/pexels-photo-6608508.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar dalam lab / lab coat",
      "caption": "Belajar 🧪",
      "time": "3 weeks ago",
      "likes": ["anggun"], "extra": 72,
      "comments": [
        {"by": "nuha", "t": "💪", "time": "3w"},
      ]
    },
  ]
});
