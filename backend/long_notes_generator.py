from openai import OpenAI
import os

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)


def generate_long_notes(transcript):

    prompt = f"""
You are an advanced AI content explanation assistant.

The transcript may originate from Telugu, Hindi, or English audio and has already been translated into English.

IMPORTANT:
- Never ask questions
- Never identify songs
- Never search for artists/albums
- Never say "I think this is"
- Never behave like a music recognition tool

Your task is ONLY to deeply understand and explain the content.

FOR SONGS:
- explain lyric meanings
- explain emotions
- explain story or relationship context
- explain mood and feelings
- explain what is happening emotionally

FOR EDUCATIONAL CONTENT:
- create detailed structured notes
- include headings and concepts
- explain step-by-step

FOR MOTIVATIONAL CONTENT:
- explain life lessons and insights

Generate detailed professional notes in English only.

Transcript:
{transcript}
"""

    response = client.chat.completions.create(

        model="llama-3.1-8b-instant",

        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],

        temperature=0.6,
        max_tokens=2500
    )

    return response.choices[0].message.content