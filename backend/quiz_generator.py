import os
import json
import re

from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)


def clean_json_response(text):

    text = text.strip()

    text = re.sub(r"```json", "", text)
    text = re.sub(r"```", "", text)

    return text.strip()


def generate_quiz(transcript):

    prompt = f"""
Generate 10 multiple choice questions from the transcript below.

IMPORTANT RULES:
1. Each question MUST have exactly 4 options.
2. Only ONE option should be correct.
3. Instead of giving answer index,
   give the FULL CORRECT ANSWER TEXT.
4. Return ONLY valid JSON.
5. No markdown.
6. No explanations.

Return format EXACTLY like this:

[
  {{
    "question": "Question here",
    "options": [
      "Option A",
      "Option B",
      "Option C",
      "Option D"
    ],
    "correctAnswer": "Option C"
  }}
]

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

        temperature=0.3
    )

    raw_output = (
        response.choices[0]
        .message
        .content
    )

    cleaned_output = clean_json_response(raw_output)

    try:

        quiz_data = json.loads(cleaned_output)

        # CONVERT ANSWER TEXT -> INDEX
        for question in quiz_data:

            options = question["options"]

            correct_text = (
                question["correctAnswer"]
                .strip()
                .lower()
            )

            correct_index = 0

            for i, option in enumerate(options):

                if option.strip().lower() == correct_text:

                    correct_index = i
                    break

            question["correctAnswer"] = correct_index

        return quiz_data

    except Exception as e:

        print("\nQUIZ JSON ERROR\n")

        print(cleaned_output)

        print(e)

        return []