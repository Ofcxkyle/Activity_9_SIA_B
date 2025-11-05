import { FontAwesome } from '@expo/vector-icons'; // Import the icon library
import { StyleSheet, Text, View } from 'react-native';

export default function DetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the Details Screen!</Text>
      
      {/* Here is your icon! */}
      <FontAwesome name="star" size={40} color="gold" />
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
});