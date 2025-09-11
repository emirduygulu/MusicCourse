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
      onPress={() => navigation.navigate('CoursesInfoScreen', { image: require('../../assets/music/piano.jpg'), course: 'Piyano Kursu', description: 'Piyano, tuşlu ve telli bir çalgıdır. 18. yüzyılın başlarında icat edilmiştir ve klasik müzikten caz müziğine kadar geniş bir yelpazede kullanılır. Piyanonun sesi, tuşlara basıldığında çekiçlerin tellere vurmasıyla üretilir. Bu mekanizma, piyanoya dinamik bir ifade yeteneği kazandırır.  ' })}

      />
       <Information 
      title="Keman Kursu"
      image={require('../../assets/music/keman.jpg')}
      button="Keman kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', {image: require('../../assets/music/keman.jpg'), course: 'Keman Kursu', description: 'Keman, dört telli ve yayla çalınan bir yaylı çalgıdır. Orkestraların temel enstrümanlarından biridir ve solo performanslarda da sıkça kullanılır. Kemanın sesi, yayla tellerin titreştirilmesiyle elde edilir ve bu, ona zengin ve duygusal bir ton kazandırır.' })}

      />
      <Information 
      title="Gitar Kursu"
      image={require('../../assets/music/gitar.jpg')}
      button="Gitar kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', {image: require('../../assets/music/gitar.jpg'), course: 'Gitar Kursu', description: 'Gitar, genellikle altı telli bir telli çalgıdır ve parmaklarla veya pena ile çalınır. Akustik ve elektrikli olmak üzere iki ana türü vardır. Gitar, pop, rock, blues ve klasik müzik gibi çeşitli türlerde yaygın olarak kullanılır. Elektro gitar, manyetikler aracılığıyla sesi elektrik sinyallerine dönüştürerek amplifikatörler üzerinden çalınır.' })}

      />
       <Information 
      title="Çello Kursu"
      image={require('../../assets/music/cello.jpg')}
      button="Çello kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', {image: require('../../assets/music/cello.jpg'), course: 'Çello Kursu', description: 'Çello, keman ailesinin bir üyesi olup, dört telli ve yayla çalınan bir enstrümandır. Keman ve viyoladan daha büyük olup, daha derin ve zengin bir tona sahiptir. Orkestralarda, oda müziğinde ve solo performanslarda önemli bir rol oynar.' })}

      />
       <Information 
      title="Bateri Kursu"
      image={require('../../assets/music/bateri.jpg')}
      button="Bateri kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', { image: require('../../assets/music/bateri.jpg'), course: 'Bateri Kursu', description: 'Bateri, çeşitli davul ve zillerden oluşan bir vurmalı çalgı setidir. Rock, pop, caz ve diğer birçok müzik türünde ritmik temel sağlar. Bateri seti genellikle trampet, bas davul, tom-tomlar, hi-hat ve çeşitli zillerden oluşur.' })}

      />
       <Information 
      title="Elektro Gitar Kursu"
      image={require('../../assets/music/elektrogitar.jpg')}
      button="Elektro gitar kursu bilgileri"
      onPress={() => navigation.navigate('CoursesInfoScreen', { image: require('../../assets/music/elektrogitar.jpg'), course: 'Elektro Gitar Kursu', description: 'Elektro gitar, manyetikler aracılığıyla tellerin titreşimlerini elektrik sinyallerine dönüştüren bir enstrümandır. Bu sinyaller amplifikatörler aracılığıyla yükseltilir ve çeşitli efektlerle şekillendirilebilir. Elektro gitar, rock, blues ve caz gibi müzik türlerinde yaygın olarak kullanılır.' })}

      />    
      </ScrollView>
  )
}

const styles = StyleSheet.create({
    
})