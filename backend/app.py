from flask import Flask, request, jsonify, send_file
from flask_cors import CORS

import os
import uuid
import traceback

from audio_extractor import download_audio
from speech_to_text import transcribe_audio

from summarizer import summarize_transcript
from long_notes_generator import generate_long_notes

from pdf_generator import create_pdf
from quiz_generator import generate_quiz

from video_details import get_video_title

from session_store import session_data

app = Flask(__name__)

CORS(app)

# ==========================================
# PROCESS VIDEO ONLY ONCE
# ==========================================

@app.route("/process-video", methods=["POST"])
def process_video():

    audio_path = None

    try:

        data = request.json

        video_url = data["video_url"]

        print("\nSTEP 1 : Downloading audio...\n")

        # Download audio
        audio_path = download_audio(video_url)

        print("\nSTEP 2 : Getting video title...\n")

        # Get title
        video_title = get_video_title(
            video_url
        )

        print("\nSTEP 3 : Transcribing audio...\n")

        # Speech to text
        transcript = transcribe_audio(
            audio_path
        )

        print("\nSTEP 4 : Saving session...\n")

        # Create unique session
        session_id = str(uuid.uuid4())

        session_data[session_id] = {

            "transcript": transcript,

            "video_title": video_title
        }

        print("\nSTEP 5 : Cleaning audio...\n")

        # Delete audio file
        if audio_path and os.path.exists(audio_path):

            os.remove(audio_path)

        print("\nVIDEO PROCESSING COMPLETE\n")

        return jsonify({

            "success": True,

            "session_id": session_id,

            "video_title": video_title
        })

    except Exception as e:

        print("\nERROR IN PROCESS VIDEO\n")

        traceback.print_exc()

        # Cleanup
        if audio_path and os.path.exists(audio_path):

            os.remove(audio_path)

        return jsonify({

            "error": str(e)

        }), 500

# ==========================================
# SHORT NOTES PDF
# ==========================================

@app.route("/generate-notes", methods=["POST"])
def generate_notes():

    try:

        data = request.json

        session_id = data["session_id"]

        # Check session
        if session_id not in session_data:

            return jsonify({
                "error": "Invalid session"
            }), 400

        transcript = session_data[
            session_id
        ]["transcript"]

        video_title = session_data[
            session_id
        ]["video_title"]

        print("\nGenerating short notes...\n")

        notes = summarize_transcript(
            transcript
        )

        print("\nCreating PDF...\n")

        pdf_path, filename = create_pdf(

            notes,

            "Short Notes",

            video_title
        )

        print("\nSHORT NOTES READY\n")

        return jsonify({

            "pdf_url":
            f"/download-pdf/{filename}"

        })

    except Exception as e:

        print("\nERROR IN SHORT NOTES\n")

        traceback.print_exc()

        return jsonify({

            "error": str(e)

        }), 500

# ==========================================
# DETAILED NOTES PDF
# ==========================================

@app.route("/generate-long-notes", methods=["POST"])
def generate_long_notes_route():

    try:

        data = request.json

        session_id = data["session_id"]

        # Check session
        if session_id not in session_data:

            return jsonify({
                "error": "Invalid session"
            }), 400

        transcript = session_data[
            session_id
        ]["transcript"]

        video_title = session_data[
            session_id
        ]["video_title"]

        print("\nGenerating detailed notes...\n")

        notes = generate_long_notes(
            transcript
        )

        print("\nCreating PDF...\n")

        pdf_path, filename = create_pdf(

            notes,

            "Detailed Notes",

            video_title
        )

        print("\nDETAILED NOTES READY\n")

        return jsonify({

            "pdf_url":
            f"/download-pdf/{filename}"

        })

    except Exception as e:

        print("\nERROR IN DETAILED NOTES\n")

        traceback.print_exc()

        return jsonify({

            "error": str(e)

        }), 500

# ==========================================
# GENERATE QUIZ
# ==========================================

@app.route("/generate-quiz", methods=["POST"])
def generate_quiz_route():

    try:

        data = request.json

        session_id = data["session_id"]

        # Check session
        if session_id not in session_data:

            return jsonify({
                "error": "Invalid session"
            }), 400

        transcript = session_data[
            session_id
        ]["transcript"]

        print("\nGenerating quiz...\n")

        quiz = generate_quiz(
            transcript
        )

        print("\nQUIZ READY\n")

        return jsonify({

            "quiz": quiz

        })

    except Exception as e:

        print("\nERROR IN QUIZ\n")

        traceback.print_exc()

        return jsonify({

            "error": str(e)

        }), 500

# ==========================================
# DOWNLOAD PDF
# ==========================================

@app.route("/download-pdf/<filename>")
def download_pdf(filename):

    file_path = os.path.join(

        "generated_pdfs",

        filename
    )

    return send_file(

        file_path,

        as_attachment=True
    )

# ==========================================
# START SERVER
# ==========================================

if __name__ == "__main__":

    app.run(debug=True)
