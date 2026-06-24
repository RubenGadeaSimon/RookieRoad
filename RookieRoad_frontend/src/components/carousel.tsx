import { styles } from "@/src/styles/login.styles";
import { Dimensions, Image, Text, View } from "react-native";
import CarouselLib from "react-native-reanimated-carousel";
const { width } = Dimensions.get("window");
const data = [
  {
    title: "¿Buscando sacarte el carnet?",
    text: "Con RookieRoad te será más fácil que nunca",
    image: require("@/assets/images/Carousel1.png")
  },
  {
    title: "Preparáralo con test diarios",
    text: "Cada día tendrás un nuevo test con el que ponerte a prueba",
    image: require("@/assets/images/Carousel2.png")
  },
  {
    title: "Todo tu temario cuando quieras",
    text: "Podrás aprender las lecciones que necesites antes de examinarte",
    image: require("@/assets/images/Carousel3.png")
  },
  {
    title: "Avanza hasta el 10",
    text: "Revisa tu progreso y refuerza tus puntos débiles",
    image: require("@/assets/images/Carousel4.png")
  },
  {
    title: "Asistente IA en todo momento",
    text: "Con la ayuda de nuestra IA KC, te será más fácil que nunca",
    image: require("@/assets/images/Carousel5.png")
  }
];

export default function Carousel() {
  return (
    <View style={styles.carouselContainer}>
            <CarouselLib
            width={width}
            height={Dimensions.get("window").height * 0.6}
            autoPlay
            data={data}
            scrollAnimationDuration={1000}
            renderItem={({ item }) => (
            <View style={[styles.carouselWrapper, {width}]}>
                <Image source={item.image} style={styles.imageFinal} />
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.text}>{item.text}</Text>
            </View>
            )} 
        />  
    </View>
  );
}