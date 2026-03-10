import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function CounterScreen({ navigation }) {

  const [contador, setContador] = useState(0);

  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>

      <Text style={{ fontSize:20 }}>Contador:</Text>

      <Text style={{ fontSize:40 }}>{contador}</Text>

      <Button
        title="Sumar"
        onPress={() => setContador(contador + 1)}
      />

      <Button
        title="Ver Resultado"
        onPress={() => navigation.navigate("Resultado", { valor: contador })}
      />

    </View>
  );
}