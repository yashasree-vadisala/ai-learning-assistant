import os
import json
import uuid


SESSIONS_FOLDER = "sessions"


# Create sessions folder
if not os.path.exists(SESSIONS_FOLDER):

    os.makedirs(SESSIONS_FOLDER)


# ==========================
# CREATE SESSION
# ==========================
def create_session(
    transcript,
    video_title
):

    session_id = str(uuid.uuid4())

    session_data = {

        "transcript": transcript,

        "video_title": video_title
    }

    session_path = os.path.join(
        SESSIONS_FOLDER,
        f"{session_id}.json"
    )

    with open(
        session_path,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            session_data,
            file,
            ensure_ascii=False,
            indent=4
        )

    return session_id


# ==========================
# GET SESSION
# ==========================
def get_session(session_id):

    session_path = os.path.join(
        SESSIONS_FOLDER,
        f"{session_id}.json"
    )

    if not os.path.exists(session_path):

        return None

    with open(
        session_path,
        "r",
        encoding="utf-8"
    ) as file:

        data = json.load(file)

    return data