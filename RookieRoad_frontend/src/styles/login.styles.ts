import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");
export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingBottom: 60
  },
  slide: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imagePlaceholder: {
    width: 200,
    height: 300,
    backgroundColor: "#eee",
    borderRadius: 20,
    marginBottom: 20,
  },
  imageFinal: {
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    zIndex: 999,
  },
  text: {
    textAlign: "center",
    color: "#666",
  },
  button: {
    backgroundColor: "#F2A268",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  loginText: {
    textAlign: "center",
  },
  loginRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    marginTop: 10,
  },
  loginLink: {
    fontWeight: "bold",
    color: "#F2A268"
  },
  carouselWrapper: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingHorizontal: 20
  },
  carouselContainer: {
    alignItems: "center"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    zIndex: 10
  },
  orText: {
    textAlign: "center",
    marginVertical: 15,
    color: "#666",
  },
  socialButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "center",
  },
  socialIcon: {
    width: 32,
    height: 32,
  },
  socialText: {
    marginRight: 10,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffdddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ff4d4d",
    zIndex:10
  },
  errorIcon: {
    marginRight: 8
  },
  cornerWrapper: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 150,
    height: 150,
    overflow: "hidden",
    zIndex: 10,
    elevation: 10,
  },
  cornerImage: {
    width: 200,
    height: 200,
    position: "absolute",
    bottom: 0,
    left: 0,
    zIndex: 9999,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    backgroundColor: "#f5f5f5",
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
  },
  cardSubtitle: {
    fontSize: 13,
    color: "#666",
  },
});