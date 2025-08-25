import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Information({ title, image, button, onPress }) {
  const navigation = useNavigation();

  return (
      <View style={styles.container}>
        <Image source={image} style={styles.image} />
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('CoursesInfoScreen')}>
        <Text style={styles.button}>{button}</Text>
        </TouchableOpacity>
      </View>
    
  );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: 400,
        height: 300,
        resizeMode: 'cover',
        borderRadius: 10,
        marginBottom: 10,
        marginTop: 10,
        marginLeft: 10,
        marginRight: 10,
        alignSelf: 'center',    
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        marginTop: 10,
        marginLeft: 10,
        marginRight: 10,
        alignSelf: 'center',
    },
    button: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
        marginLeft: 10,
        marginRight: 10,
        alignSelf: 'center',
        width: 220,
        height: 40,
        backgroundColor: '#332D56',
        borderRadius: 10,
        textAlign: 'center',
        padding: 10,
        color: 'white',
        fontSize: 16,
    },
})