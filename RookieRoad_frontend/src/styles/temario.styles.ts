import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
  },

  header: {
    backgroundColor: "#E89B5B",
    padding: 15,
    borderRadius: 10,
  },

  logo: {
    color: "#fff",
    fontWeight: "bold",
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
  },

  subtitle: {
    color: "#777",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },

  cardHighlight: {
    backgroundColor: "#F2D5BD",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },

  cardSoft: {
    backgroundColor: "#EEE",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  cardTitle: {
    fontSize: 12,
    color: "#555",
  },

  cardMain: {
    fontWeight: "bold",
  },

  section: {
    marginTop: 20,
    fontWeight: "bold",
  },

  topicCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    alignItems: "center",
  },

  progressBar: {
    height: 6,
    backgroundColor: "#ddd",
    borderRadius: 10,
    marginTop: 5,
  },

  progressFill: {
    height: 6,
    backgroundColor: "#E89B5B",
    borderRadius: 10,
  },

  percent: {
    marginLeft: 10,
    fontWeight: "bold",
  },

  small: {
    fontSize: 12,
    color: "#777",
  },

  bold: {
    fontWeight: "bold",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  stat: {
    width: "48%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  statValue: {
    fontWeight: "bold",
    fontSize: 16,
  },

  /* MENU */
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },

  menu: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  item: {
    paddingVertical: 15,
  },
});