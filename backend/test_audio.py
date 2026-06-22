from audio_extractor import download_audio

url = input("Enter Video URL: ")

path = download_audio(url)

print("Audio Saved:", path)