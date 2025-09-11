import { StyleSheet, View } from 'react-native';
import React from 'react';
import InfoScreen from '../../components/InfoScreen';

export default function CoursesInfoScreen({ route }) {
  const { course = 'Bilinmeyen Kurs', description = 'Açıklama bulunamadı.', image } = route.params || {};

  return (
    <View style={styles.container}>
      <InfoScreen image={image} course={course} description={description}  />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});