# ادامه ساخت صدا (بعد از رفع سهمیه TTS)
1. `python3 ~/workspace/custom-connectors/custom.gemini/bin/gemini_tts.py --text-file tts.txt --output voiceover-raw.wav --voice Leda --model gemini-3.8-flash-lite-tts --style "<style in SCRIPT.md run>"`
2. کوتاه‌کردن سکوت‌ها (نگه‌داشتن ۰٫۱۳ ثانیه) + درج مکث تمرین ۲٫۵ ثانیه قبل از جواب + پد پایانی ۰٫۶ ثانیه => voiceover.wav یک ترک یکپارچه (مثل finalize_audio قسمت ۴ نسخه ۱).
3. ASR کلمه‌ای faster-whisper روی صدای نهایی؛ SEG_START و کسر بیت‌ها در gen_storyboard.py با زمان واقعی جایگزین شود؛ storyboard.ts بازسازی.
4. `python3 make_audio.py --sfx-only` برای بازرها روی زمان واقعی فرم‌های غلط.
5. رندر استیل همه صحنه‌ها + فریم میانی جابه‌جایی‌ها، ممیزی کلاس‌های نقص، typecheck.
6. مدت نهایی باید ≤۱۷۹ ثانیه باشد؛ اگر بیشتر شد اول تکرار/تمرین کم شود، نه آموزش و نه سرعت صدا.
