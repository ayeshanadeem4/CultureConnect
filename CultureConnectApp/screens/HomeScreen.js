import { useContext, useEffect, useState } from "react";

import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { SavedEventsContext } from "../context/SavedEventsContext";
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

const categories = ["All", "Festival", "Culture", "Language", "Workshop", "Community"];

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [events, setEvents] = useState([]);

  const { savedEvents, toggleSaveEvent } = useContext(SavedEventsContext);
  const { colors } = useContext(ThemeContext);

  useEffect(() => {
    fetchEvents();
  }, []);

  const getEventImage = (imageName) => {
    if (imageMap[imageName]) {
      return imageMap[imageName];
    }

    return {
      uri: `${API_URL}/uploads/${imageName}`,
    };
  };

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${API_URL}/get_events.php`);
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

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.category.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || event.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: colors.subText }]}>
            Welcome back 👋
          </Text>

          <Text style={[styles.title, { color: colors.text }]}>
            Discover Culture Events
          </Text>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate("ProfileTab")}>
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={[
          styles.search,
          {
            backgroundColor: colors.card,
            color: colors.text,
            borderColor: colors.subText,
          },
        ]}
        placeholder="Search events, culture, language..."
        placeholderTextColor={colors.subText}
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {categories.map((cat) => (
          <TouchableOpacity key={cat} onPress={() => setSelectedCategory(cat)}>
            <Text
              style={[
                selectedCategory === cat ? styles.categoryActive : styles.category,
                selectedCategory === cat
                  ? { backgroundColor: colors.primary, color: "#fff" }
                  : { backgroundColor: colors.card, color: colors.text },
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {events.length > 0 && search === "" && selectedCategory === "All" && (
        <View style={styles.featuredCard}>
          <Image source={events[0].image} style={styles.featuredImage} />

          <Text style={styles.featuredLabel}>Featured Event</Text>
          <Text style={styles.featuredTitle}>{events[0].title}</Text>
          <Text style={styles.featuredInfo}>📍 {events[0].location}</Text>
          <Text style={styles.featuredInfo}>📅 {events[0].date}</Text>

          <TouchableOpacity
            style={[styles.featuredButton, { backgroundColor: colors.button }]}
            onPress={() => navigation.navigate("EventDetails", { event: events[0] })}
          >
            <Text style={styles.featuredButtonText}>View Details</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Upcoming Events
      </Text>

      {filteredEvents.length === 0 ? (
        <Text style={[styles.noResult, { color: colors.subText }]}>
          No events found
        </Text>
      ) : (
        filteredEvents.map((event) => {
          const isSaved = savedEvents.some((item) => item.id === event.id);

          return (
            <TouchableOpacity
              key={event.id}
              style={[styles.eventCard, { backgroundColor: colors.card }]}
              onPress={() => navigation.navigate("EventDetails", { event })}
            >
              <Image source={event.image} style={styles.eventImage} />

              <TouchableOpacity
                style={styles.heartButton}
                onPress={() => toggleSaveEvent(event)}
              >
                <Ionicons
                  name={isSaved ? "heart" : "heart-outline"}
                  size={28}
                  color={isSaved ? "red" : "#fff"}
                />
              </TouchableOpacity>

              <View style={{ paddingTop: 10 }}>
                <Text style={[styles.eventTitle, { color: colors.text }]}>
                  {event.title}
                </Text>

                <Text style={styles.eventCategory}>{event.category}</Text>

                <Text style={[styles.eventInfo, { color: colors.subText }]}>
                  📍 {event.location}
                </Text>

                <Text style={[styles.eventInfo, { color: colors.subText }]}>
                  📅 {event.date}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: {
    marginTop: 45,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: { fontSize: 14 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 5,
  },
  profileIcon: { fontSize: 30 },
  search: {
    padding: 15,
    borderRadius: 14,
    marginTop: 25,
    borderWidth: 1,
  },
  categories: { marginTop: 20 },
  categoryActive: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
    overflow: "hidden",
    fontWeight: "600",
  },
  category: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 10,
    overflow: "hidden",
    fontWeight: "600",
  },
  featuredCard: {
    backgroundColor: "#1F4D3A",
    borderRadius: 22,
    padding: 18,
    marginTop: 28,
  },
  featuredImage: {
    width: "100%",
    height: 180,
    borderRadius: 18,
    marginBottom: 15,
    resizeMode: "cover",
  },
  featuredLabel: {
    color: "#C9A227",
    fontWeight: "bold",
    marginBottom: 10,
  },
  featuredTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  featuredInfo: {
    color: "#F8F4EC",
    marginBottom: 6,
  },
  featuredButton: {
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
  },
  featuredButtonText: {
    color: "#1F4D3A",
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
  },
  noResult: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
  eventCard: {
    borderRadius: 18,
    marginBottom: 20,
    overflow: "hidden",
    position: "relative",
  },
  eventImage: {
    width: "100%",
    height: 180,
    resizeMode: "cover",
  },
  heartButton: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 50,
    padding: 8,
    zIndex: 10,
  },
  eventTitle: {
    fontSize: 20,
    fontWeight: "bold",
    paddingHorizontal: 15,
  },
  eventCategory: {
    color: "#C9A227",
    fontWeight: "600",
    marginTop: 5,
    paddingHorizontal: 15,
  },
  eventInfo: {
    marginTop: 5,
    marginBottom: 10,
    paddingHorizontal: 15,
  },
});