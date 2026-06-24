import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(255, 231, 215, 0.86)",
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: "#F2A268",
    marginHorizontal: -20,
    paddingHorizontal:20
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  logo: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    alignContent: "center"
  },


  profile: {
    fontSize: 20,
  },

  greeting: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
  },

  sub: {
    fontWeight: "normal",
    color: "#777",
  },

  card: {
    backgroundColor: "#E89B5B",
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
  },

  cardTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  cardSub: {
    color: "#fff",
    marginBottom: 15,
  },

  primaryButton: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  primaryButtonText: {
    fontWeight: "bold",
    color: "#E89B5B",
  },

  progressCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 16,
    marginTop: 20,
  },

  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  sectionTitle: {
    fontWeight: "bold",
  },

  percent: {
    color: "#E89B5B",
    fontWeight: "bold",
  },

  progressBar: {
    height: 8,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginVertical: 10,
  },

  progressFill: {
    height: 8,
    backgroundColor: "#E89B5B",
    borderRadius: 10,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  stat: {
    alignItems: "center",
  },

  statNumber: {
    fontWeight: "bold",
  },

  statLabel: {
    fontSize: 11,
    color: "#777",
  },

  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  actionCard: {
    backgroundColor: "#fff",
    flex: 1,
    padding: 15,
    borderRadius: 16,
    marginHorizontal: 5,
    alignItems: "center",
  },

  actionIcon: {
    fontSize: 20,
    marginBottom: 5,
  },

  actionTitle: {
    fontWeight: "bold",
  },

  actionSub: {
    fontSize: 11,
    color: "#777",
  },

  resultsCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 16,
    marginTop: 20,
    marginBottom: 30,
  },

  resultRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  resultText: {
    color: "#333",
  },

  resultGood: {
    color: "green",
    fontWeight: "bold",
  },

  resultBad: {
    color: "red",
    fontWeight: "bold",
  },
  orangeButton: {
    backgroundColor: "#F2A268",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
  shineOverlay: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(255,255,255,0.35)",
  },
});