import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

const ColorChangeApp = () => {
  const [bgColor, setBgColor] = useState('white');

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Button title="pink" onPress={() => setBgColor('pink')} />
      <Button title="yellow" onPress={() => setBgColor('yellow')} />
      <Button title="Light blue " onPress={() => setBgColor('lightblue')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', gap: 10, padding: 20 },
});

export default ColorChangeApp;