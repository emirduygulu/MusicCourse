import { StyleSheet, Text, View } from 'react-native'
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import CourseScreen from './CourseScreen';



export default function CoursesInfoScreen({ route }) {
    const { course = 'Bilinmeyen Kurs', description = 'Açıklama bulunamadı.' } = route.params || {};

  return (
    <View>
      <Text>{course}</Text>
      <Text>{description}</Text>
    </View>
  );
}


const styles = StyleSheet.create({


})