import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';

export default function InfoScreen({ course, description, image }) {
  return (
    <View style={styles.container}>
      <Image source={image} style={styles.image} />
      <Text style={styles.courseTitle}>{course}</Text>
      <Text style={styles.courseDescription}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,

  },
  image: {
    width: 400,
    height: 300,
    resizeMode: 'cover',
    borderRadius: 10,
    marginBottom: 10,
  },
  courseTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  courseDescription: {
    fontSize: 16,
    marginHorizontal: 20,
    lineHeight: 24,
  },
});