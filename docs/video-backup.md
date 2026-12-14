# Backup videos on Bunny Stream

Why: if YouTube is blocked at a school, a video is taken down, or the channel goes away, the site still plays every lesson video.

How it works
- Pages keep playing YouTube first. `assets/site-nav.js` loads `assets/video-backup.js` on any page with a YouTube video or link
  (slides and lesson plans get it from `tools/video-backup/tag.js`, called by the teacher-resource builders).
- `assets/video-backup.json` lists YouTube id -> Bunny video id (public ids only). A video not in the list is left alone.
- The player switches to the Bunny copy when: youtube.com does not load within 6 seconds (blocked), the video's thumbnail is
  YouTube's "removed" placeholder (deleted / private), or the viewer clicks "Video not playing? Watch the backup copy".
  YouTube watch links are pointed at the Bunny play page in the same cases. `?video=backup` / `?video=youtube` / `?video=auto`
  in a page address forces a choice (remembered in the browser).
- Cost (Dec 2026): storage $0.01/GB/month (no extra replication regions), US delivery $0.01/GB, encoding + player free,
  $1/month minimum. About $1 to $3 a month for the site's ~95 videos.

One-time setup (Kevin)
1. Download the videos: takeout.google.com -> Deselect all -> tick "YouTube and YouTube Music" -> "All YouTube data included":
   keep only "videos" (and "video metadata" if offered) -> Next -> Export once, .zip -> Create export. Download the zip(s)
   from the email and unzip into ~/Downloads/Takeout. (Or download single videos in YouTube Studio -> Content -> ... -> Download.)
2. bunny.net -> Sign up -> Stream -> Add Video Library, name "CyberTeaches". Do not add extra replication regions
   (they cost more and cannot be removed).
3. Library -> Security: add allowed domain cyberteaches.com (other sites can't embed your videos).
4. Library -> API: note the Library ID. The API Key is a secret: never paste it into a chat, the repo or a note.

Upload (on the Mac, in Terminal)
```
cd ~/Documents/cyberteaches && git pull
read -s -p "Bunny API key: " K; echo; read -p "Bunny Library ID: " L
printf 'BUNNY_LIBRARY_ID=%s\nBUNNY_API_KEY=%s\n' "$L" "$K" > tools/video-backup/.bunny; unset K
node tools/video-backup/bunny.js upload ~/Downloads/Takeout
```
Only the videos the site uses are uploaded (it matches files by YouTube id or title). Safe to run again: it skips videos
already backed up. Then commit `assets/video-backup.json` (Claude can do it from the Mac folder).
`node tools/video-backup/bunny.js status` shows how many site videos have a copy; `list` writes `tools/video-backup/videos.csv`.
Videos dragged into the Bunny dashboard by hand: `node tools/video-backup/bunny.js match ~/Downloads/Takeout` maps them by title.

New videos later: add the YouTube video to the site as usual, then run the upload command again.
