import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999,
    elevation: 999,
    flexDirection: "row",
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "black",
    opacity: 0.5,
  },

  menu: {
    position: "absolute",
    left: 0,
    width: 280,
    height: "100%",
    backgroundColor: "#fff",
    paddingTop: 50,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
    paddingVertical: 14,
    gap: 12,
  },

  item: {
    flexDirection: "row",
    paddingVertical: 15,
  },

  itemText: {
    fontSize: 16,
    color: "#333",
  },

  closeBtn: {
    position: "absolute",
    top: 20,
    right: 20,
    padding: 6,
    borderRadius: 20,
    backgroundColor: "#f2f2f2",
  },
});