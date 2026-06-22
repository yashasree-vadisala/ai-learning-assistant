import { motion } from "framer-motion";

import { Trophy } from "lucide-react";

import { useNavigate } from "react-router-dom";

export default function ResultPage() {

  const navigate = useNavigate();

  const quizQuestions = JSON.parse(
    localStorage.getItem("quizData")
  ) || [];

  const userAnswers = JSON.parse(
    localStorage.getItem("userAnswers")
  ) || [];

  let score = 0;

  quizQuestions.forEach((q, index) => {

    if (
      userAnswers[index] ===
      q.correctAnswer
    ) {
      score++;
    }

  });

  const percentage = Math.round(
    (score / quizQuestions.length) * 100
  );

  return (

    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl p-12 shadow-2xl text-center max-w-2xl w-full">

        <div className="flex justify-center mb-8">

          <div className="w-24 h-24 rounded-full bg-yellow-400 flex items-center justify-center">

            <Trophy
              className="text-white"
              size={50}
            />

          </div>

        </div>

        <h1 className="text-5xl font-bold mb-6">

          Quiz Completed!

        </h1>

        <p className="text-7xl font-bold text-purple-600 mb-6">

          {percentage}%

        </p>

        <p className="text-xl mb-8">

          You scored {score} /
          {quizQuestions.length}

        </p>

        <button

          onClick={() =>
            navigate("/key")
          }

          className="px-8 py-4 rounded-xl bg-purple-600 text-white text-lg"
        >

          Show Answer Key

        </button>

      </div>

    </div>

  );

}