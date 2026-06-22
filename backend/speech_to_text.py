from groq import Groq
from dotenv import load_dotenv
from pydub import AudioSegment

import os
import math
import uuid

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


# ==========================================
# SPLIT AUDIO INTO CHUNKS
# ==========================================

def split_audio(
    audio_path,
    chunk_length_ms=600000
):

    audio = AudioSegment.from_file(
        audio_path
    )

    total_length = len(audio)

    chunks = []

    total_chunks = math.ceil(
        total_length / chunk_length_ms
    )

    for i in range(total_chunks):

        start = i * chunk_length_ms

        end = min(
            (i + 1) * chunk_length_ms,
            total_length
        )

        chunk = audio[start:end]

        chunk_name = (
            f"chunk_{uuid.uuid4()}.mp3"
        )

        chunk.export(
            chunk_name,
            format="mp3",
            bitrate="128k"
        )

        chunks.append(chunk_name)

    return chunks


# ==========================================
# TRANSCRIBE AUDIO
# ==========================================

def transcribe_audio(audio_path):

    print("\nUsing Groq Whisper API...\n")

    # Split into chunks
    audio_chunks = split_audio(
        audio_path,
        chunk_length_ms=10 * 60 * 1000
    )

    full_transcript = ""

    for index, chunk_path in enumerate(
        audio_chunks
    ):

        print(
            f"Transcribing chunk "
            f"{index + 1}/{len(audio_chunks)}"
        )

        with open(chunk_path, "rb") as file:

            transcription = (
                client.audio.transcriptions.create(

                    file=(
                        chunk_path,
                        file.read()
                    ),

                    model="whisper-large-v3",

                    response_format="verbose_json",

                    temperature=0,

                    prompt="""
                    Transcribe the audio exactly as spoken.

                    Rules:
                    - Output only spoken words or lyrics
                    - Do not summarize
                    - Do not explain
                    - Do not identify songs
                    - Do not generate extra sentences
                    - Preserve lyrics naturally
                    - Keep original language naturally
                    """
                )
            )

        chunk_text = (
            transcription.text.strip()
        )

        print(
            f"\nChunk {index + 1} Transcript:\n"
        )

        print(chunk_text)

        print("\n------------------\n")

        full_transcript += (
            chunk_text + "\n"
        )

        # Delete chunk
        if os.path.exists(chunk_path):

            os.remove(chunk_path)

    # Save transcript for debugging

    with open(
        "debug_transcript.txt",
        "w",
        encoding="utf-8"
    ) as f:

        f.write(full_transcript)

    return full_transcript.strip()