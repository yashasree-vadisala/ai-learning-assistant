import os
import uuid

def save_transcript(text):

    os.makedirs("transcripts", exist_ok=True)

    filename = f"{uuid.uuid4()}.txt"

    path = os.path.join(
        "transcripts",
        filename
    )

    with open(path, "w", encoding="utf-8") as file:

        file.write(text)

    return path