import { startTest, submitAnswer } from "@/src/api/test";
import TestResultOverlay from "@/src/components/testResultsOverlay";
import { styles } from "@/src/styles/test.styles";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { getExplanation } from "@/src/api/tutor";

export default function TestScreen() {
  const [testId, setTestId] = useState<number | null>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState(0);

  const params = useLocalSearchParams();
  const testType = (params.type as string) || "RANDOM";
  const numQuestions = Number(params.numberOfQuestions) || 10;

  const [explanation, setExplanation] = useState("");
  const [loadingExplanation, setLoadingExplanation] = useState(false);

  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  // CARGAR TEST
  useEffect(() => {
    const loadTest = async () => {
      try {
        const res = await startTest({
          type: testType,
          topics: [],
          numberOfQuestions: numQuestions,
        });

        setTestId(res.testId);
        setQuestions(res.totalQuestions);
      } catch (err) {
        console.log("Error loading test", err);
      }
    };

    loadTest();
  }, []);

  if (!questions.length || !questions[currentIndex]) {
    return <Text>Cargando...</Text>;
  }

  const answers = [
    currentQuestion.optionA,
    currentQuestion.optionB,
    currentQuestion.optionC,
    currentQuestion.optionD
  ];

  const handleAnswer = async (index: number) => {
    if (!testId) return;

    setSelected(index);
    setShowResult(true);

    const letters = ["A", "B", "C", "D"];
    const letter = letters[index];

    const res = await submitAnswer(testId, {
      questionId: currentQuestion.id,
      selectedAnswer: letter,
    });

    if (res.correct) {
      setScore(res.score);
    } else {
      setErrors((prev) => prev + 1);
    }

    fetchExplanation(letter);
  };

  const handleNext = () => {
    setSelected(null);
    setShowResult(false);
    setExplanation("");

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  const fetchExplanation = async (selectedLetter: string) => {
    setLoadingExplanation(true);
    setExplanation("");

    try {
      const data = await getExplanation({
        question: currentQuestion.statement,
        options: [
          currentQuestion.optionA,
          currentQuestion.optionB,
          currentQuestion.optionC,
          currentQuestion.optionD,
        ],
        correctAnswer: currentQuestion.correctAnswer,
        userAnswer: selectedLetter,
      });

      setExplanation(data.explanation);
    } catch (err) {
      console.log("Error explicación", err);
    }

    setLoadingExplanation(false);
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Test</Text>
        <Text style={styles.headerSub}>
          Pregunta {currentIndex + 1} de {questions.length}
        </Text>
      </View>

      {/* PROGRESS BAR */}
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      {/* QUESTION */}
      <View style={styles.card}>
        <Text style={styles.question}>
          {currentQuestion.statement}
        </Text>
      </View>

      {/* ANSWERS */}
      <View style={styles.answersContainer}>
        {answers.map((item, index) => {
          const isSelected = selected === index;

          let backgroundColor = "#fff";
          let borderColor = "#ddd";

          if (showResult) {
            if (item && ["A","B","C","D"][index] === currentQuestion.correctAnswer)
              backgroundColor = "#D4EDDA";
            else if (isSelected)
              backgroundColor = "#F8D7DA";
          } else if (isSelected) {
            borderColor = "#E89B5B";
          }

          return (
            <TouchableOpacity
              key={index}
              style={[styles.answer, { backgroundColor, borderColor }]}
              onPress={() => handleAnswer(index)}
              disabled={showResult}
            >
              <Text style={styles.answerText}>
                {String.fromCharCode(65 + index)}. {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* FEEDBACK */}
      {showResult && (
        <View style={styles.feedback}>
          <Text style={styles.correct}>
            Resultado guardado
          </Text>

          {loadingExplanation ? (
            <Text style={{ marginTop: 10 }}>
              Generando explicación...
            </Text>
          ) : explanation ? (
            <Text style={{ marginTop: 10 }}>
              💡 {explanation}
            </Text>
          ) : null}
        </View>
      )}

      {/* STATS */}
      <View style={styles.stats}>
        <Text style={styles.stat}>✔ {score}</Text>
        <Text style={styles.stat}>❌ {errors}</Text>
      </View>

      {/* BOTÓN SIGUIENTE */}
      {showResult && (
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextText}>Siguiente</Text>
        </TouchableOpacity>
      )}

      {finished && (
        <TestResultOverlay
          score={score}
          total={questions.length}
          onFinish={() => {
            setFinished(false);
            router.replace("/tabs/home");
          }}
        />
      )}
    </View>
  );
}