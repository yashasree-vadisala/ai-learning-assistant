export default function KeyPage() {

  const quizQuestions = JSON.parse(
    localStorage.getItem("quizData")
  ) || [];

  const userAnswers = JSON.parse(
    localStorage.getItem("userAnswers")
  ) || [];

  return (

    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 p-8">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">

          Answer Key

        </h1>

        <div className="space-y-6">

          {quizQuestions.map((q, index) => {

            const correct =
              userAnswers[index] ===
              q.correctAnswer;

            return (

              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg"
              >

                <h2 className="text-xl font-bold mb-4">

                  {index + 1}. {q.question}

                </h2>

                <div className="space-y-3">

                  {q.options.map(
                    (option, oIndex) => {

                      let style =
                        "border-gray-200";

                      if (
                        oIndex ===
                        q.correctAnswer
                      ) {
                        style =
                          "bg-green-500 text-white border-green-500";
                      }

                      else if (
                        oIndex ===
                          userAnswers[index] &&
                        !correct
                      ) {
                        style =
                          "bg-red-500 text-white border-red-500";
                      }

                      return (

                        <div
                          key={oIndex}
                          className={`p-4 rounded-xl border-2 ${style}`}
                        >

                          {option}

                        </div>

                      );

                    }
                  )}

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </div>

  );

}