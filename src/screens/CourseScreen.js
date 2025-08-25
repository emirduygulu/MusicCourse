import { StyleSheet, Text, View , Image, ScrollView} from 'react-native'
import React from 'react'
import Information from '../../components/Information';
import { useNavigation } from '@react-navigation/native';

export default function CourseScreen() {
    const navigation = useNavigation();
  return (
    <ScrollView>
 <Information 
      title="Piyano Kursu"
      image={require('../../assets/music/piano.jpg')}
      button="Piyano Kurs Bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', { course: 'Piyano Kursu', description: 'Piyano kursu açıklamaları...' })}

      />
       <Information 
      title="Keman Kursu"
      image={require('../../assets/music/keman.jpg')}
      button="Keman kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', { course: 'Keman Kursu', description: 'Keman kursu açıklamaları...' })}

      />
      <Information 
      title="Gitar Kursu"
      image={require('../../assets/music/gitar.jpg')}
      button="Gitar kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', { course: 'Gitar Kursu', description: 'Gitar kursu açıklamaları...' })}

      />
       <Information 
      title="Çello Kursu"
      image={require('../../assets/music/cello.jpg')}
      button="Çello kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', { course: 'Çello Kursu', description: 'Çello kursu açıklamaları...' })}

      />
       <Information 
      title="Bateri Kursu"
      image={require('../../assets/music/bateri.jpg')}
      button="Bateri kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', { course: 'Bateri Kursu', description: 'Bateri kursu açıklamaları...' })}

      />
       <Information 
      title="Elektro Gitar Kursu"
      image={require('../../assets/music/elektrogitar.jpg')}
      button="Elektro gitar kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', { course: 'Elektro Gitar Kursu', description: 'Elektro gitar kursu açıklamaları...' })}

      />    
      </ScrollView>
  )
}

const styles = StyleSheet.create({
    
})