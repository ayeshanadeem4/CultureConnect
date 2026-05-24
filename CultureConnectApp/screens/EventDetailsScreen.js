import { useContext, useEffect, useState } from "react";

import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import * as Notifications from "expo-notifications";

import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function EventDetailsScreen({ route }) {

  const { event } = route.params;

  const { colors } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  const [rsvp, setRsvp] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchComments();
  }, []);

  const openMap = () => {

    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      event.location
    )}`;

    Linking.openURL(url);

  };

  const setReminder = async () => {

    try {

      const permission = await Notifications.requestPermissionsAsync();

      if (permission.status !== "granted") {

        Alert.alert(
          "Permission Required",
          "Please allow notifications."
        );

        return;

      }

      await Notifications.scheduleNotificationAsync({

        content: {
          title: "CultureConnect Reminder",
          body: `Don't forget: ${event.title} is coming up!`,
          sound: true,
        },

        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 10,
        },

      });

      Alert.alert(
        "Reminder Set",
        "Lock your phone or leave the app. You should receive it in 10 seconds."
      );

    } catch (error) {

      console.log("Notification error:", error);

      Alert.alert(
        "Error",
        "Notification could not be scheduled."
      );

    }

  };

  const fetchComments = async () => {

    try {

      const response = await fetch(
        `http://192.168.1.204/cultureconnect_api/get_comments.php?event_id=${event.id}`
      );

      const data = await response.json();

      setComments(data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleRSVP = async () => {

    try {

      const formData = new FormData();

      formData.append("user_id", user.id);
      formData.append("event_id", event.id);

      const response = await fetch(
        "http://192.168.1.204/cultureconnect_api/rsvp.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.status === "success") {

        setRsvp(true);

        Alert.alert(
          "Success",
          data.message
        );

      } else {

        Alert.alert(
          "Notice",
          data.message
        );

      }

    } catch (error) {

      console.log(error);

      Alert.alert(
        "Error",
        "Could not save RSVP"
      );

    }

  };

  const addComment = async () => {

    if (comment.trim() === "") return;

    try {

      const formData = new FormData();

      formData.append("user_id", user.id);
      formData.append("event_id", event.id);
      formData.append("comment", comment);

      const response = await fetch(
        "http://192.168.1.204/cultureconnect_api/add_comment.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.status === "success") {

        setComment("");

        fetchComments();

        Alert.alert(
          "Success",
          "Comment added"
        );

      } else {

        Alert.alert(
          "Error",
          data.message
        );

      }

    } catch (error) {

      console.log(error);

      Alert.alert(
        "Error",
        "Could not add comment"
      );

    }

  };

  return (

    <ScrollView
      style={[
        styles.container,
        { backgroundColor: colors.background }
      ]}
    >

      <Image
        source={event.image}
        style={styles.bannerImage}
      />

      <View style={styles.content}>

        <Text
          style={[
            styles.title,
            { color: colors.text }
          ]}
        >
          {event.title}
        </Text>

        <Text
          style={[
            styles.info,
            { color: colors.subText }
          ]}
        >
          📍 {event.location}
        </Text>

        <TouchableOpacity
          style={styles.mapButton}
          onPress={openMap}
        >
          <Text style={styles.mapButtonText}>
            Open in Maps
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reminderButton}
          onPress={setReminder}
        >
          <Text style={styles.reminderButtonText}>
            Set Reminder
          </Text>
        </TouchableOpacity>

        <Text
          style={[
            styles.info,
            { color: colors.subText }
          ]}
        >
          📅 {event.date}
        </Text>

        <Text
          style={[
            styles.info,
            { color: colors.subText }
          ]}
        >
          ⏰ {event.time}
        </Text>

        <Text
          style={[
            styles.sectionTitle,
            { color: colors.text }
          ]}
        >
          About Event
        </Text>

        <Text
          style={[
            styles.description,
            { color: colors.subText }
          ]}
        >
          {event.description}
        </Text>

        <TouchableOpacity
          style={
            rsvp
              ? styles.rsvpDoneButton
              : [
                  styles.rsvpButton,
                  { backgroundColor: colors.button }
                ]
          }
          onPress={handleRSVP}
        >
          <Text style={styles.rsvpButtonText}>
            {rsvp
              ? "RSVP CONFIRMED ✓"
              : "RSVP NOW"}
          </Text>
        </TouchableOpacity>

        <Text
          style={[
            styles.sectionTitle,
            { color: colors.text }
          ]}
        >
          Comments
        </Text>

        {comments.length === 0 ? (

          <Text
            style={[
              styles.noCommentText,
              { color: colors.subText }
            ]}
          >
            No comments yet.
          </Text>

        ) : (

          comments.map((item) => (

            <View
              key={item.id}
              style={[
                styles.commentCard,
                { backgroundColor: colors.card }
              ]}
            >

              <Text
                style={[
                  styles.commentName,
                  { color: colors.text }
                ]}
              >
                {item.name}
              </Text>

              <Text
                style={[
                  styles.commentText,
                  { color: colors.subText }
                ]}
              >
                {item.comment}
              </Text>

            </View>

          ))

        )}

        <TextInput
          style={[
            styles.commentInput,
            {
              backgroundColor: colors.card,
              color: colors.text,
              borderColor: colors.subText,
            },
          ]}
          placeholder="Write a comment..."
          placeholderTextColor={colors.subText}
          value={comment}
          onChangeText={setComment}
        />

        <TouchableOpacity
          style={styles.commentButton}
          onPress={addComment}
        >
          <Text style={styles.commentButtonText}>
            Add Comment
          </Text>
        </TouchableOpacity>

      </View>

    </ScrollView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  bannerImage: {
    width: "100%",
    height: 260,
    resizeMode: "cover",
  },

  content: {
    padding: 22,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 15,
  },

  info: {
    fontSize: 16,
    marginBottom: 8,
  },

  mapButton: {
    backgroundColor: "#4285F4",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 5,
    marginBottom: 10,
  },

  mapButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  reminderButton: {
    backgroundColor: "#C9A227",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  reminderButtonText: {
    color: "#1F4D3A",
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 28,
    marginBottom: 14,
  },

  description: {
    lineHeight: 24,
    fontSize: 16,
  },

  rsvpButton: {
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 30,
  },

  rsvpDoneButton: {
    backgroundColor: "#C9A227",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 30,
  },

  rsvpButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
  },

  noCommentText: {
    fontSize: 15,
    marginBottom: 15,
  },

  commentCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
  },

  commentName: {
    fontWeight: "bold",
    marginBottom: 5,
  },

  commentText: {},

  commentInput: {
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 10,
  },

  commentButton: {
    backgroundColor: "#C9A227",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 40,
  },

  commentButtonText: {
    color: "#1F4D3A",
    fontWeight: "bold",
    fontSize: 16,
  },

});