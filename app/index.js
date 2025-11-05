import { Link } from 'expo-router'; // Import Link instead of Button
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is the Home Screen</Text>
      
      {/* In Expo Router, we use <Link> to navigate. */}
      {/* It will navigate to the file named 'details.js' */}
      <Link href="/details" style={styles.link}>
        Go to Details
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: 15 
  },
  text: { 
    fontSize: 18 
  },
  link: {
    fontSize: 16,
    color: '#007AFF', // iOS blue link color
    padding: 10,
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 5,
  }
});