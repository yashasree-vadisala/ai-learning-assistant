import { useState } from "react";

import axios from "axios";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import {
  Video,
  Brain,
  BookOpen,
  ArrowRight,
  FileText,
  ClipboardList,
  HelpCircle,
  CheckCircle,
} from "lucide-react";

import "./index.css";

export default function App() {

  const navigate = useNavigate();

  const [url, setUrl] = useState("");

  const [isProcessed, setIsProcessed] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [sessionId, setSessionId] =
    useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!url.trim()) return;

    try {

      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/process-video",
        {
          video_url: url,
        }
      );

      setSessionId(
        response.data.session_id
      );

      setIsProcessed(true);

    } catch (error) {

      console.log(error);

      alert("Processing failed");

    } finally {

      setLoading(false);

    }
  };

  const generateShortNotes = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/generate-notes",
        {
          session_id: sessionId,
        }
      );

      window.open(
        `http://127.0.0.1:5000${response.data.pdf_url}`,
        "_blank"
      );

    } catch (error) {

      console.log(error);

      alert("Failed to generate notes");

    }
  };

  const generateLongNotes = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/generate-long-notes",
        {
          session_id: sessionId,
        }
      );

      window.open(
        `http://127.0.0.1:5000${response.data.pdf_url}`,
        "_blank"
      );

    } catch (error) {

      console.log(error);

      alert("Failed to generate long notes");

    }
  };

  const generateQuiz = async () => {

    try {

      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:5000/generate-quiz",
        {
          session_id: sessionId,
        }
      );

      const quizData = response.data.quiz;

      navigate("/quiz", {
        state: {
          quizData,
        },
      });

    } catch (error) {

      console.log(error);

      alert("Quiz generation failed");

    } finally {

      setLoading(false);

    }
  };

  const features = [
    {
      icon: Video,
      text: "YouTube, Instagram & More",
    },
    {
      icon: Brain,
      text: "AI-Powered Analysis",
    },
    {
      icon: BookOpen,
      text: "Structured Notes and Quiz",
    },
  ];

  return (

    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50">

      {/* LEFT FLOATING ICON */}

      <motion.div
        animate={{
          y: [0, -15, 0],
          rotate: [-8, 8, -8],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="absolute top-52 left-10 hidden md:flex"
      >

        <div className="w-20 h-20 bg-white/90 rounded-3xl shadow-2xl flex items-center justify-center rotate-[-8deg]">

          <CheckCircle
            size={40}
            className="text-green-500"
          />

        </div>

      </motion.div>

      {/* RIGHT FLOATING ICON */}

      <motion.div
        animate={{
          y: [0, 15, 0],
          rotate: [8, -8, 8],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="absolute bottom-40 right-10 hidden md:flex"
      >

        <div className="w-20 h-20 bg-white/90 rounded-3xl shadow-2xl flex items-center justify-center rotate-[8deg]">

          <BookOpen
            size={40}
            className="text-teal-500"
          />

        </div>

      </motion.div>

      {/* BLOBS */}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 40, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute top-20 left-10 w-80 h-80 rounded-full bg-cyan-300/40 blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-emerald-300/40 blur-3xl"
      />

      {/* MAIN */}

      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-20">

        {/* TITLE */}

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="pb-3 text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 bg-clip-text text-transparent"
        >
          StudyForge
        </motion.h1>

        {/* SUBTITLE */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-xl text-gray-600 text-center max-w-2xl"
        >
          Transform any video into structured study material
        </motion.p>

        {/* INPUT */}

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full max-w-4xl mt-14"
        >

          <div className="relative">

            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-teal-400 to-emerald-400 blur-xl opacity-40" />

            <div className="relative flex items-center bg-white rounded-3xl shadow-2xl overflow-hidden border border-teal-100">

              <div className="pl-6">
                <Video
                  size={28}
                  className="text-teal-600"
                />
              </div>

              <input
                type="text"
                placeholder="Paste video URL (YouTube, Instagram, etc.)"
                value={url}
                onChange={(e) =>
                  setUrl(e.target.value)
                }
                className="flex-1 px-5 py-6 text-lg outline-none"
              />

              <motion.button
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                type="submit"
                className="mr-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-semibold flex items-center gap-2 shadow-lg"
              >

                {loading
                  ? "Processing..."
                  : "Process"}

                <ArrowRight size={20} />

              </motion.button>

            </div>

          </div>

        </motion.form>

        {/* BEFORE PROCESS */}

        {!isProcessed ? (

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-4xl">

            {features.map((feature, index) => (

              <motion.div
                key={index}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-white/90 rounded-3xl p-8 shadow-xl border border-teal-100"
              >

                <motion.div
                  whileHover={{
                    rotate: 360,
                    scale: 1.1,
                  }}
                  transition={{
                    duration: 0.7,
                  }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-100 flex items-center justify-center mb-6"
                >

                  <feature.icon
                    size={30}
                    className="text-teal-600"
                  />

                </motion.div>

                <h3 className="text-xl font-semibold text-gray-800">
                  {feature.text}
                </h3>

              </motion.div>

            ))}

          </div>

        ) : (

          /* AFTER PROCESS */

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 w-full max-w-5xl">

            {/* SHORT NOTES */}

            <motion.button
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              onClick={generateShortNotes}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-teal-100"
            >

              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.1,
                }}
                transition={{
                  duration: 0.7,
                }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-100 flex items-center justify-center mb-6 mx-auto"
              >

                <FileText
                  className="text-teal-600"
                  size={34}
                />

              </motion.div>

              <h3 className="font-bold text-xl text-gray-800 mb-2">
                Short Notes PDF
              </h3>

              <p className="text-gray-500 text-sm">
                Concise summary of key points
              </p>

            </motion.button>

            {/* LONG NOTES */}

            <motion.button
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              onClick={generateLongNotes}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-teal-100"
            >

              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.1,
                }}
                transition={{
                  duration: 0.7,
                }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-100 flex items-center justify-center mb-6 mx-auto"
              >

                <ClipboardList
                  className="text-teal-600"
                  size={34}
                />

              </motion.div>

              <h3 className="font-bold text-xl text-gray-800 mb-2">
                Long Notes PDF
              </h3>

              <p className="text-gray-500 text-sm">
                Detailed comprehensive notes
              </p>

            </motion.button>

            {/* QUIZ */}

            <motion.button
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              onClick={generateQuiz}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-teal-100"
            >

              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.1,
                }}
                transition={{
                  duration: 0.7,
                }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-100 to-emerald-100 flex items-center justify-center mb-6 mx-auto"
              >

                <HelpCircle
                  className="text-teal-600"
                  size={34}
                />

              </motion.div>

              <h3 className="font-bold text-xl text-gray-800 mb-2">
                Generate Quiz
              </h3>

              <p className="text-gray-500 text-sm">
                Test your understanding
              </p>

            </motion.button>

          </div>

        )}

      </div>

    </div>

  );
}