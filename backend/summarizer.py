from openai import OpenAI
import os

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)


def summarize_transcript(transcript):

    prompt = f"""
You are an AI transcript formatter.

Analyze the transcript carefully.

IMPORTANT RULES:

1. If the content is educational:
- Generate clean short notes
- Keep concepts structured

2. If the content is a song, reel, dialogue, meme, emotional clip, or lyrics:
- DO NOT summarize heavily
- DO NOT rewrite the lyrics
- DO NOT explain too much
- DO NOT identify the song
- DO NOT behave like a music analyzer

Instead:
- First show the exact transcript clearly
- Then below it give ONLY a short simple meaning/context
- Keep the meaning very short and natural
- Preserve the original lines

3. Always respond in English.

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

        temperature=0.5,
        max_tokens=1200
    )

    return response.choices[0].message.content