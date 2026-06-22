import yt_dlp
import uuid
import os


def download_audio(video_url):

    # Create downloads folder
    os.makedirs("downloads", exist_ok=True)

    unique_id = str(uuid.uuid4())

    output_template = f"downloads/{unique_id}.%(ext)s"

    ydl_opts = {

        "format": "bestaudio/best",

        "outtmpl": output_template,

        "noplaylist": True,

        "quiet": True,

        "no_warnings": True,
    }

    with yt_dlp.YoutubeDL(ydl_opts) as ydl:

        info = ydl.extract_info(
            video_url,
            download=True
        )

        downloaded_file = ydl.prepare_filename(info)
        print(downloaded_file)

    return downloaded_file