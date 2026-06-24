import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import {
  MotorcycleIcon,
  CarIcon,
  TruckIcon,
  BusIcon,
  TruckTrailerIcon,
  BicycleIcon,
} from "phosphor-react-native";
import { styles } from "@/src/styles/login.styles";
import { blue } from "react-native-reanimated/lib/typescript/Colors";

export default function SelectLicense() {
  const router = useRouter();

  const licenses = [
    {
      id: "AM",
      label: "AM - Ciclomotores",
      icon: BicycleIcon,
    },
    {
      id: "A1",
      label: "A1 - Moto ligera",
      icon: MotorcycleIcon,
    },
    {
      id: "A2",
      label: "A2 - Moto media",
      icon: MotorcycleIcon,
    },
    {
      id: "A",
      label: "A - Moto sin límite",
      icon: MotorcycleIcon,
    },
    {
      id: "B",
      label: "B - Coche",
      icon: CarIcon,
    },
    {
      id: "C",
      label: "C - Camiones",
      icon: TruckIcon,
    },
    {
      id: "D",
      label: "D - Autobuses",
      icon: BusIcon,
    },
    {
      id: "B+E",
      label: "B+E - Remolques",
      icon: TruckTrailerIcon,
    },
  ];

  return (
    <View style={[styles.container, {backgroundColor: "rgba(242, 162, 104, 0.5)"}]}>
      
        {/* TÍTULO */}
        <Text style={[styles.title, { paddingTop: 10}]}>
        Selecciona el permiso que deseas estudiar
        </Text>

        {/* LISTA */}
        <View style={{ paddingTop: 10 }}>
            {licenses.map((lic) => {
            const Icon = lic.icon;

            return (
                <TouchableOpacity
                key={lic.id}
                style={styles.card}
                onPress={() => router.replace("/tabs/home")}
                >
                <Icon size={28} color="#F2A268" weight="fill" />

                <View style={{ marginLeft: 12 }}>
                    <Text style={styles.cardTitle}>{lic.id}</Text>
                    <Text style={styles.cardSubtitle}>{lic.label}</Text>
                </View>
                </TouchableOpacity>
            );
            })}
        </View>
    </View>
  );
}