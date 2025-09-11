import { StyleSheet, Text, View, Button, Image } from 'react-native'
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import CourseScreen from './CourseScreen';
import CoursesInfoScreen from './CoursesInfoScreen';   

export default function HomeScreen() {
    const navigation = useNavigation();
  return (
    <View style={styles.container}>
    <Image source={require('../../assets/course.jpg')} style={styles.logo} />
      <Text style={styles.title}>Welcome to the Course Project</Text>
      <View style={styles.buttonContainer}>
      <View style={styles.buttonContent}>
      <Button title="Popüler Kurslar" onPress={() => navigation.navigate('CourseScreen')} color="#000" fontWeight="bold" fontSize={16} />
      </View>
      <View style={styles.buttonContent}>
      <Button title="Kurs Bilgileri" onPress={() => navigation.navigate('CoursesInfoScreen')} color="#000" fontWeight="bold" fontSize={16} /> 
      </View>
      </View>
      
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    logo: {
        width: 400,
        height: 400,
        marginBottom: 50,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#000',
        borderStyle: 'solid',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#000',
        borderStyle: 'solid',
        boxShadow: '0 0 10px 0 rgba(0, 0, 0, 0.5)',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 20,
    },  
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        marginTop: 10,
        gap: 20,
    },
    buttonContent: {
        flexDirection: 'row',
        width: '100%',
        backgroundColor: '#000',
        borderRadius: 10,
        boxShadow: '0 0 10px 0 rgba(0, 0, 0, 0.5)',
        fontWeight: 'bold',
        fontSize: 16,
        width: 150,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
    },
        
    
})