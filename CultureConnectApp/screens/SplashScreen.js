import { useEffect, useRef } from "react";

import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function SplashScreen({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),

      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 900,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              { translateY: slideAnim },
            ],
          },
        ]}
      >
        <Text style={styles.logo}>🌍</Text>

        <Text style={styles.title}>CultureConnect</Text>

        <Text style={styles.subtitle}>
          Discover community and culture events near you
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1F4D3A",
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  content: {
    alignItems: "center",
  },

  logo: {
    fontSize: 75,
    marginBottom: 20,
  },

  title: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
    marginBottom: 12,
  },

  subtitle: {
    color: "#F8F4EC",
    fontSize: 17,
    textAlign: "center",
    lineHeight: 25,
    marginBottom: 45,
  },

  button: {
    backgroundColor: "#C9A227",
    paddingVertical: 15,
    paddingHorizontal: 45,
    borderRadius: 30,
  },

  buttonText: {
    color: "#1F4D3A",
    fontSize: 18,
    fontWeight: "bold",
  },
});