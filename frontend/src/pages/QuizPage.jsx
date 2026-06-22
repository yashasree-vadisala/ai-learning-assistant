import { useState } from "react";

import { motion } from "framer-motion";

import { useLocation, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle,
  Trophy,
  Check,
  X,
} from "lucide-react";

export default function QuizPage() {

  const location = useLocation();

  const navigate = useNavigate();

  // GET QUIZ DATA FROM APP.JSX

  const rawQuizData =
    location.state?.quizData || [];

  // NORMALIZE BACKEND DATA

  const quizQuestions = rawQuizData.map(
    (q) => ({

      question:
        q.question || "Question",

      options:
        Array.isArray(q.options)
          ? q.options
          : Object.values(q.options || {}),

      // FIXED HERE
      correctAnswer:
        typeof q.correctAnswer === "number"
          ? q.correctAnswer
          : 0,

    })
  );

  // SAFETY CHECK

  if (quizQuestions.length === 0) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50">

        <div className="bg-white p-10 rounded-3xl shadow-xl text-center">

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            No Quiz Found
          </h1>

          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 rounded-xl bg-teal-500 text-white font-semibold"
          >
            Go Back
          </button>

        </div>

      </div>
    );
  }

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  const [selectedOption, setSelectedOption] =
    useState(null);

  const [answers, setAnswers] =
    useState([]);

  const [showResults, setShowResults] =
    useState(false);

  const [showAnswerKey, setShowAnswerKey] =
    useState(false);

  const currentQuiz =
    quizQuestions[currentQuestion];

  const progress =
    ((currentQuestion + 1) /
      quizQuestions.length) *
    100;

  const isLastQuestion =
    currentQuestion ===
    quizQuestions.length - 1;

  // NEXT QUESTION

  const handleNext = () => {

    if (selectedOption === null) return;

    setAnswers([
      ...answers,
      selectedOption,
    ]);

    setSelectedOption(null);

    setCurrentQuestion(
      currentQuestion + 1
    );
  };

  // FINISH QUIZ

  const handleFinish = () => {

    if (selectedOption === null) return;

    setAnswers([
      ...answers,
      selectedOption,
    ]);

    setShowResults(true);
  };

  // SCORE

  const calculateScore = () => {

    let score = 0;

    [...answers].forEach(
      (answer, index) => {

        if (
          answer ===
          quizQuestions[index]
            ?.correctAnswer
        ) {
          score++;
        }
      }
    );

    return score;
  };

  // ANSWER KEY PAGE

  if (showAnswerKey) {

    return (

      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 py-14 px-4">

        <div className="max-w-4xl mx-auto">

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="bg-white rounded-3xl p-8 shadow-2xl mb-8"
          >

            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              Answer Key
            </h1>

            <p className="text-lg text-gray-600">
              Score :
              <span className="font-bold text-teal-600 ml-2">
                {calculateScore()} /
                {quizQuestions.length}
              </span>
            </p>

          </motion.div>

          <div className="space-y-6">

            {quizQuestions.map(
              (q, qIndex) => {

                const userAnswer =
                  answers[qIndex];

                const isCorrect =
                  userAnswer ===
                  q.correctAnswer;

                return (

                  <motion.div
                    key={qIndex}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    className="bg-white rounded-3xl p-8 shadow-xl"
                  >

                    <div className="flex items-start justify-between mb-6">

                      <h2 className="text-xl font-bold text-gray-800">
                        {qIndex + 1}.{" "}
                        {q.question}
                      </h2>

                      {isCorrect ? (
                        <Check className="text-green-500" />
                      ) : (
                        <X className="text-red-500" />
                      )}

                    </div>

                    <div className="space-y-3">

                      {q.options.map(
                        (
                          option,
                          index
                        ) => {

                          let styles =
                            "border-gray-200 bg-gray-50";

                          if (
                            index ===
                            q.correctAnswer
                          ) {
                            styles =
                              "bg-green-500 text-white border-green-500";
                          }

                          else if (
                            index ===
                              userAnswer &&
                            !isCorrect
                          ) {
                            styles =
                              "bg-red-500 text-white border-red-500";
                          }

                          return (

                            <div
                              key={index}
                              className={`p-4 rounded-2xl border-2 ${styles}`}
                            >

                              <span className="font-bold mr-2">
                                {String.fromCharCode(
                                  65 +
                                    index
                                )}
                                .
                              </span>

                              {option}

                            </div>
                          );
                        }
                      )}

                    </div>

                  </motion.div>
                );
              }
            )}

          </div>

        </div>

      </div>
    );
  }

  // RESULT PAGE

  if (showResults) {

    const score =
      calculateScore();

    const percentage =
      Math.round(
        (score /
          quizQuestions.length) *
          100
      );

    return (

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 px-4">

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          className="bg-white rounded-3xl p-12 shadow-2xl text-center max-w-2xl w-full"
        >

          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center mx-auto mb-8">

            <Trophy
              size={50}
              className="text-white"
            />

          </div>

          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Quiz Completed!
          </h1>

          <p className="text-8xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-5">
            {percentage}%
          </p>

          <p className="text-xl text-gray-600 mb-10">
            You scored{" "}
            <span className="font-bold text-teal-600">
              {score}
            </span>{" "}
            out of{" "}
            <span className="font-bold text-teal-600">
              {quizQuestions.length}
            </span>
          </p>

          <button
            onClick={() =>
              setShowAnswerKey(true)
            }
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold text-lg"
          >
            Show Answer Key
          </button>

        </motion.div>

      </div>
    );
  }

  // MAIN QUIZ PAGE

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 px-4 py-12">

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="w-full max-w-3xl bg-white rounded-3xl p-10 shadow-2xl"
      >

        {/* HEADER */}

        <div className="flex items-center justify-between mb-8">

          <p className="text-lg font-semibold text-teal-600">
            Question {currentQuestion + 1} of{" "}
            {quizQuestions.length}
          </p>

          <div className="flex-1 ml-8 h-3 bg-gray-200 rounded-full overflow-hidden">

            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: `${progress}%`,
              }}
              className="h-full bg-gradient-to-r from-teal-500 to-emerald-500"
            />

          </div>

        </div>

        {/* QUESTION */}

        <h1 className="text-3xl font-bold text-gray-800 mb-10">
          {currentQuiz.question}
        </h1>

        {/* OPTIONS */}

        <div className="space-y-4 mb-10">

          {currentQuiz.options.map(
            (option, index) => (

              <motion.button
                key={index}
                whileHover={{
                  scale: 1.02,
                }}
                onClick={() =>
                  setSelectedOption(
                    index
                  )
                }
                className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all ${
                  selectedOption ===
                  index
                    ? "bg-teal-50 border-teal-500 shadow-lg"
                    : "bg-white border-gray-200"
                }`}
              >

                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                    selectedOption ===
                    index
                      ? "bg-gradient-to-br from-teal-500 to-emerald-500"
                      : "bg-gradient-to-br from-teal-400 to-emerald-400"
                  }`}
                >

                  {String.fromCharCode(
                    65 + index
                  )}

                </div>

                <span className="text-lg text-gray-800 font-medium">
                  {option}
                </span>

              </motion.button>
            )
          )}

        </div>

        {/* BUTTON */}

        <div className="flex justify-end">

          {!isLastQuestion ? (

            <button
              onClick={handleNext}
              disabled={
                selectedOption ===
                null
              }
              className={`px-8 py-4 rounded-2xl text-white font-semibold flex items-center gap-2 ${
                selectedOption ===
                null
                  ? "bg-gray-300"
                  : "bg-gradient-to-r from-teal-500 to-emerald-500"
              }`}
            >

              Next Question

              <ArrowRight size={20} />

            </button>

          ) : (

            <button
              onClick={handleFinish}
              disabled={
                selectedOption ===
                null
              }
              className={`px-8 py-4 rounded-2xl text-white font-semibold flex items-center gap-2 ${
                selectedOption ===
                null
                  ? "bg-gray-300"
                  : "bg-gradient-to-r from-teal-500 to-emerald-500"
              }`}
            >

              Finish Quiz

              <CheckCircle
                size={20}
              />

            </button>

          )}

        </div>

      </motion.div>

    </div>

  );
}