import yt_dlp


def get_video_title(video_url):

    try:

        ydl_opts = {
            "quiet": True
        }

        with yt_dlp.YoutubeDL(ydl_opts) as ydl:

            info = ydl.extract_info(
                video_url,
                download=False
            )

            title = info.get("title")

            if title:
                return title

            return "Video Content"

    except Exception:

        return "Video Content"