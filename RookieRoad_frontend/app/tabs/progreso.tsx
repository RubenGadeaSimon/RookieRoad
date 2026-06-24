import { styles } from "@/src/styles/temario.styles";
import { ScrollView, Text, View } from "react-native";

export default function ProgresoScreen() {
  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.logo}>🚗 RookieRoad</Text>
      </View>

      <Text style={styles.title}>Tu Progreso</Text>
      <Text style={styles.subtitle}>
        ¡Sigue así, vas por buen camino! 🚀
      </Text>

      {/* PROGRESO GENERAL */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text>Progreso General</Text>
          <Text style={styles.percent}>68%</Text>
        </View>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: "68%" }]} />
        </View>

        <Text style={styles.small}>
          Has completado 68 de 100 lecciones
        </Text>
      </View>

      {/* STATS */}
      <View style={styles.grid}>
        <Stat label="Media de aciertos" value="82%" />
        <Stat label="Tests completados" value="34" />
        <Stat label="Temas dominados" value="7" />
        <Stat label="Temas pendientes" value="5" />
      </View>

      {/* RENDIMIENTO */}
      <View style={styles.card}>
        <Text style={styles.bold}>Rendimiento por Tema</Text>

        <Bar label="Señales" value={92} />
        <Bar label="Prioridades" value={75} />
        <Bar label="Mecánica" value={63} />
        <Bar label="Primeros auxilios" value={41} />
      </View>

    </ScrollView>
  );
}

const Stat = ({ label, value }: any) => (
  <View style={styles.stat}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.small}>{label}</Text>
  </View>
);

const Bar = ({ label, value }: any) => (
  <View style={{ marginTop: 10 }}>
    <Text style={styles.small}>{label}</Text>
    <View style={styles.progressBar}>
      <View style={[styles.progressFill, { width: `${value}%` }]} />
    </View>
  </View>
);