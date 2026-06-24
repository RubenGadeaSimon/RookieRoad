import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
    paddingTop: 50,
  },

  header: {
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },

  headerSub: {
    color: "#777",
  },

  progressBar: {
    height: 6,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginBottom: 20,
  },

  progressFill: {
    height: 6,
    backgroundColor: "#E89B5B",
    borderRadius: 10,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
  },

  question: {
    fontSize: 16,
    fontWeight: "bold",
  },

  answersContainer: {
    gap: 10,
  },

  answer: {
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
  },

  answerText: {
    fontSize: 14,
  },

  feedback: {
    marginTop: 20,
    padding: 15,
    borderRadius: 12,
    backgroundColor: "#fff",
  },

  correct: {
    color: "green",
    fontWeight: "bold",
  },

  incorrect: {
    color: "red",
    fontWeight: "bold",
  },

  explanation: {
    marginTop: 5,
    color: "#555",
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 20,
  },

  stat: {
    fontWeight: "bold",
  },

  nextButton: {
    marginTop: 20,
    backgroundColor: "#E89B5B",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  nextText: {
    color: "#fff",
    fontWeight: "bold",
  },
});