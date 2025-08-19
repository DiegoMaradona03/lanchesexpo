import { router, useLocalSearchParams } from "expo-router";
import { Button, FlatList, Image, StyleSheet, Text, View } from "react-native";
import { lanches } from "../assets/mockups/lanches";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: "#fce",
    padding: 16,
  },
  titulo: {
    fontWeight: "bold",
    fontSize: 24,
    color: "rgba(255, 208, 0, 1)",
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    marginBottom: 12,
  },
  imagem: {
    width: "100%",
    height: "50%",
  },
  ingrediente: {
    fontSize: 16,
    padding: 4,
  },
});

export default function Detalhes() {
  const { id } = useLocalSearchParams();
  const indice = lanches.findIndex((lanche) => lanche.id === Number(id));

  function voltar() {
    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{lanches[indice].nome}</Text>
      <Image source={{ uri: lanches[indice].image }} style={styles.imagem} />
      <Text style={styles.text}>Ingredientes:</Text>

      <FlatList
        data={lanches[indice].ingredientes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.ingrediente}>• {item}</Text>
        )}
      />

      <Button title="Voltar" color="rgba(255, 0, 0, 1)" onPress={voltar} />
    </View>
  );
}