from speech_to_text import transcribe_audio

audio_path = "generated_audio/bf16d210-bf38-4d4e-a412-8945ec74108f.mp3"

text = transcribe_audio(audio_path)

print(text)