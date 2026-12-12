
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import {
  useFonts,
  RobotoMono_400Regular,
  RobotoMono_700Bold,
} from '@expo-google-fonts/roboto-mono';

export default function App() {

  const [fontsLoaded] = useFonts({
    RobotoMono: RobotoMono_400Regular,
    RobotoMonoBold: RobotoMono_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#333333"
      />

      <View style={styles.header}>
        <Image
          source={require('./assets/profile.jpg')}
          style={styles.profileImage}
        />

        <Text style={styles.name}>Andrei J. Rupido</Text>

        <Text style={styles.course}>
          BS Information Technology
        </Text>
      </View>

      <ScrollView style={styles.body}>

        <Text style={styles.heading}>About Me</Text>

        <Text style={styles.paragraph}>
          Hello World! I am a 3rd Year Information Technology
          student at CvSU Main Campus who enjoys learning about
          programming, technology, and web/mobile application
          development.
        </Text>

        <Text style={styles.paragraph}>
          I am passionate about exploring new technologies
          and improving my skills in software development.
        </Text>

        <Text style={styles.paragraph}>
          I enjoy creating applications, solving problems,
          playing games, and learning new programming
          languages together with AI.
        </Text>

        <Text style={styles.paragraph}>
          My goal is to become a skilled IT professional
          and contribute to innovative technology solutions
          in the AI era.
        </Text>

        <Text style={styles.heading}>Hobbies</Text>

        <Text style={styles.hobby}>• Programming</Text>
        <Text style={styles.hobby}>• Web Development</Text>
        <Text style={styles.hobby}>• Playing Online Games</Text>
        <Text style={styles.hobby}>• Playing Outdoor Activities</Text>
        <Text style={styles.hobby}>• Watching Movies</Text>
        <Text style={styles.hobby}>• Listening to Music</Text>
        <Text style={styles.hobby}>• Learning New Technologies</Text>

        <Text style={styles.heading}>Online Photo (URI)</Text>

        <Image
          source={{
            uri: 'https://picsum.photos/300/200',
          }}
          style={styles.onlineImage}
        />

        <Text style={styles.caption}>
          Image loaded from an online URL.
        </Text>

      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2026 Andrei Rupido
        </Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },


  header: {
    backgroundColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 22,
    fontFamily: 'RobotoMonoBold',
  },

  course: {
    color: '#DDDDDD',
    fontSize: 14,
    marginTop: 5,
    fontFamily: 'RobotoMono',
  },

  
  body: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 20,
    fontFamily: 'RobotoMonoBold',
    color: '#333333',
    marginTop: 15,
    marginBottom: 10,
  },

  paragraph: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 24,
    textAlign: 'justify',
    fontFamily: 'RobotoMono',
    marginBottom: 15,
  },

  hobby: {
    fontSize: 15,
    color: '#555555',
    fontFamily: 'RobotoMono',
    marginBottom: 8,
  },

  onlineImage: {
    width: 200,
    height: 130,
    borderRadius: 10,
    marginTop: 5,
  },

  caption: {
    fontSize: 12,
    color: '#777777',
    fontFamily: 'RobotoMono',
    marginTop: 8,
    marginBottom: 20,
  },

  footer: {
    backgroundColor: '#333333',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
  },

  footerText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: 'RobotoMono',
  },

});
