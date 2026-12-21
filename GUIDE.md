# AKS PDF WORLD 1.1.0 | Windows x64

## Install aur update

1. Purane version mein apne edits save karke app band karein. **AKS_PDF_WORLD_Setup.exe** chalayein. Installer lagbhag 954 MB ka hai. App ko disk par kareeb 1.68 GB chahiye, saath mein documents aur temporary files ke liye extra space rakhein.
2. Windows ke current account mein installation hota hai. Desktop shortcut aur Explorer ka right-click menu optional hain. Default PDF viewer apne aap nahi badalta.
3. Start Menu se **AKS PDF WORLD** kholein. **Settings → Language → हिन्दी** se Hindi navigation milega. Kuch advanced panels aur instructions English mein hain.
4. Setup unsigned hai. Publisher certificate shamil nahi hai. Sirf apne trusted source ki build use karein. SHA256SUMS.txt GitHub release mein hai.

## Editing ka sahi tareeka

- **Normal PDF** — Edit PDF kholkar page ke neele box par click karein. Right panel mein text, font, size ya color badlein. **Apply edit** dabayein. Original font available na ho to app substitute kar sakta hai. Extra lamba text fit nahi ho to line chhoti karein. Scanned image ke liye OCR use karein.
- **Scanned PDF ya photo** — OCR Scanner mein English, Hindi + English, Hindi, Urdu + English ya Urdu choose karein. **Scan page** dabayein. Low-confidence boxes orange hain. Faint print par enhancement ya doosra layout try karein. Sideways page ko pehle Organize pages se rotate karein.
- **Page par dikhne wala text badalna** — Scan ke baad page par box select karein, correction likhein aur **Apply edit** dabayein. Kai lines ke liye recognized text mein changes karke **Show changed lines on page** dabayein. Original scan ke upar correction aata hai. Image ke original pixels file mein rehte hain, isliye confidential content hatane ke liye is method ka use na karein.
- **Sirf search aur copy** — OCR output check karein, phir **Add searchable text layer** dabayein. Original image dikhegi, search layer mein corrected text milega. Line count same rakhein. Har line ke andar words badal sakte hain. Pehle se text wali PDF mein duplicate layer se bachein.
- **Word file** — OCR ke baad **Export editable Word**. Ismein recognized text aata hai. Original scan ka layout recreate nahi hota.
- **Multiple PDFs** — All tools → Batch processing → Searchable PDF ya OCR to text. Searchable PDF un pages ko skip karta hai jahan pehle se selectable text hai. Mixed pages ko manually check karein.
- **Save** — Apply ke baad **Ctrl+S** ya **Save PDF** dabayein. Nayi file ka naam select karein. Success message mein saved path dekhein. Original file ko backup rakhein. Editor mein unsaved changes app band karne par kho sakte hain.

## 60 requested features and practical limits

| Numbers | Included | Scope |
|---|---|---|
| 1–3 | Reader, blank PDF, click-to-edit, delete, replace, multilingual paragraphs, image tools | Text editing works within detected spans. Unusual encodings, rotated text and exact paragraph reflow may require manual adjustment. Embedded image edits affect every use of the same image. |
| 4–6 | Word, Excel and PowerPoint exports | Word supports formatted text/images or plain text. Excel detects tables or exports lines. PowerPoint supports editable elements or image slides. Check complex layouts manually. |
| 7–11, 23 | Open Office, TXT or image files as PDF, export a page to JPEG or PNG | The bundled LibreOffice engine handles Office conversion. Missing fonts and complex formatting may change pagination. |
| 12–20 | Merge, split, compress images, lossless repack, rotate, crop, drag reorder, delete, extract and insert | Page gallery handles selected pages and ZIP splitting. Crop hides content. Lossy compression affects image quality. |
| 21–22 | Offline OCR with automatic and manual layout modes, searchable PDFs, corrections and export | Printed text works best. Poor scans, handwriting, figures, mixed columns and right-to-left reading order can still produce errors. Check numbers and names. |
| 24–29, 60 | Document AI and AI Assistant | Local Qwen 2.5 0.5B. Translation, summary, writing, extraction, quizzes and custom prompts. Document AI processes page ranges in passages. Chat uses ranked excerpts. AI results need verification. Translation is text output. |
| 30–33 | Draw, type, place image signatures, PKCS#12 signing, offline validation, AES password protection, authorized unlock | Visual marks do not authenticate a signer. Offline trust can be Unknown or Validation Incomplete. No USB token, trusted timestamp or online revocation retrieval. |
| 34–36 | Watermarks, header, footer and numbering | Removal targets this application's watermarks. |
| 37–42 | Pen, arrows, shapes, highlights, underlining, sticky notes, note editing, form creation, filling and flattening | Basic text, checkbox, list, dropdown and empty signature fields. Certificate signing creates a separate field. No XFA or advanced form calculations. |
| 43–49 | Text and visual comparison, repair, metadata, batch jobs, printing, search and outline | Compare visually shows page previews with red differences. Repair rewrites readable PDFs. Search library checks workspace documents and comments. |
| 50–52 | Cloud folders and Share & review | Choose a local sync folder or shared Windows folder. Sync and access control depend on your installed provider or network. PDF copies use unique names. Notes and replies are separate JSON files tied to the exact PDF contents. Names are self-reported. No direct OAuth, public links, live simultaneous editing or authenticated approvals. |
| 53–55 | Dark mode, high contrast, English/Hindi navigation, keyboard shortcuts, reflow reading, read aloud and accessibility screening | Speech needs a system voice. Reports are basic checks and do not certify PDF/UA. |
| 56–59 | Offline files, drag and drop, library, tabs, recents, stars and up to 12 previous workspace versions | Remember files is opt-in. Shared reviews and file history are separate. Session remembers page position. |

## Privacy and sharing

Choose a dedicated synced folder. Everyone with access can read its PDF copies and review notes. Share PDF copy asks for confirmation. Posting a note writes a separate file. To collaborate, open the same PDF version and choose the same shared folder. Sync clients handle transport and conflicts. The desktop app runs its PDF engine on loopback port 38765. The AI model and OCR data are bundled.

Remember files stores unencrypted PDFs and version history on this device. Clearing saved history does not erase exported copies, backups or copies already synced elsewhere. Disabling retention does not remove old files. Use Remove for individual stored copies. Editing can invalidate signatures and produce unencrypted results. Redaction by matching text needs manual inspection for scans, hidden text and metadata. Use trusted files. This build has no dedicated malware scanner or independent security audit. Review third-party licensing before redistribution.

