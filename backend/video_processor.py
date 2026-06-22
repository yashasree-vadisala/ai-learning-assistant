from audio_extractor import download_audio
from speech_to_text import transcribe_audio

def process_video(video_url):

    print("Downloading audio...")

    audio_path = download_audio(video_url)

    print("Transcribing audio...")

    transcript = transcribe_audio(audio_path)

    return transcript