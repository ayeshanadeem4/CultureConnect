import { useContext, useEffect, useState } from "react";

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

const API_URL = "http://192.168.1.204/cultureconnect_api";

const imageMap = {
  "eid.jpg": require("../assets/images/eid.jpg"),
  "culture.jpg": require("../assets/images/culture.jpg"),
  "language.jpg": require("../assets/images/language.jpg"),
  "holi.jpg": require("../assets/images/holi.jpg"),
  "diwali.jpg": require("../assets/images/diwali.jpg"),
  "lunar.jpg": require("../assets/images/lunar.jpg"),
  "christmas.jpg": require("../assets/images/christmas.jpg"),
  "african.jpg": require("../assets/images/african.jpg"),
  "durga.jpg": require("../assets/images/puja.jpg"),
};

export default function MyRSVPScreen({ navigation }) {
  const [events, setEvents] = useState([]);

  const { colors } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchRSVPs();
  }, []);

  const getEventImage = (imageName) => {
    if (imageMap[imageName]) {
      return imageMap[imageName];
    }

    return {
      uri: `${API_URL}/uploads/${imageName}`,
    };
  };

  const fetchRSVPs = async () => {
    try {
      const response = await fetch(
        `${API_URL}/get_rsvps.php?user_id=${user.id}`
      );

      const data = await response.json();

      const formattedEvents = data.map((event) => ({
        id: Number(event.id),
        title: event.title,
        category: event.category,
        location: event.location,
        date: event.event_date,
        time: event.event_time,
        description: event.description,
        image: getEventImage(event.image_name),
      }));

      setEvents(formattedEvents);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <Text
        style={[
          styles.title,
          { color: colors.text },
        ]}
      >
        My RSVPs
      </Text>

      {events.length === 0 ? (
        <Text
          style={[
            styles.emptyText,
            { color: colors.subText },
          ]}
        >
          No RSVP events yet ❤️
        </Text>
      ) : (
        events.map((event) => (
          <TouchableOpacity
            key={event.id}
            style={[
              styles.card,
              { backgroundColor: colors.card },
            ]}
            onPress={() =>
              navigation.navigate("EventDetails", { event })
            }
          >
            <Image source={event.image} style={styles.image} />

            <View style={styles.content}>
              <Text
                style={[
                  styles.eventTitle,
                  { color: colors.text },
                ]}
              >
                {event.title}
              </Text>

              <Text
                style={[
                  styles.info,
                  { color: colors.subText },
                ]}
              >
                📅 {event.date}
              </Text>

              <Text
                style={[
                  styles.info,
                  { color: colors.subText },
                ]}
              >
                📍 {event.location}
              </Text>
            </View>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 25,
  },
  emptyText: {
    textAlign: "center",
    fontSize: 16,
    marginTop: 50,
  },
  card: {
    borderRadius: 18,
    overflow: "hidden",
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
  content: {
    padding: 18,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  info: {
    marginBottom: 5,
  },
});