import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ResultScreen({ route, navigation }) {

  const { valor } = route.params;

  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>

      <Text style={{ fontSize:20 }}>Resultado final:</Text>

      <Text style={{ fontSize:40 }}>{valor}</Text>

      <Button
        title="Volver"
        onPress={() => navigation.goBack()}
      />

    </View>
  );
}