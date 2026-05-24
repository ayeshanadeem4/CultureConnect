import { useState } from "react";

import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

export default function AddEventScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const addEvent = async () => {
    console.log("Add Event button clicked");

    if (!title || !category || !location || !eventDate || !eventTime || !description || !image) {
      Alert.alert("Error", "Please fill all fields and choose an image");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("title", title);
      formData.append("category", category);
      formData.append("location", location);
      formData.append("event_date", eventDate);
      formData.append("event_time", eventTime);
      formData.append("description", description);

      const imageResponse = await fetch(image.uri);
      const imageBlob = await imageResponse.blob();

      formData.append("image", imageBlob, "event.jpg");

      const response = await fetch(
        "http://192.168.1.204/cultureconnect_api/add_event.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      console.log("Server response:", data);

      if (data.status === "success") {
        Alert.alert("Success", "Event added successfully");
        navigation.navigate("HomeTab");
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      console.log("Add event error:", error);
      Alert.alert("Error", "Could not add event");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add New Event</Text>

      <TextInput style={styles.input} placeholder="Event Title" value={title} onChangeText={setTitle} />

      <TextInput style={styles.input} placeholder="Category e.g. Festival" value={category} onChangeText={setCategory} />

      <TextInput style={styles.input} placeholder="Location" value={location} onChangeText={setLocation} />

      <TextInput style={styles.input} placeholder="Date e.g. 20 June 2026" value={eventDate} onChangeText={setEventDate} />

      <TextInput style={styles.input} placeholder="Time e.g. 12:00 PM" value={eventTime} onChangeText={setEventTime} />

      <TextInput
        style={styles.textArea}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.imageButtonText}>
          {image ? "Change Image" : "Choose Event Image"}
        </Text>
      </TouchableOpacity>

      {image && <Image source={{ uri: image.uri }} style={styles.previewImage} />}

      <TouchableOpacity style={styles.button} onPress={addEvent}>
        <Text style={styles.buttonText}>Add Event</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F4EC",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1F4D3A",
    marginTop: 50,
    marginBottom: 25,
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  textArea: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    height: 100,
    textAlignVertical: "top",
  },

  imageButton: {
    backgroundColor: "#C9A227",
    padding: 15,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 15,
  },

  imageButtonText: {
    color: "#1F4D3A",
    fontWeight: "bold",
    fontSize: 16,
  },

  previewImage: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginBottom: 15,
  },

  button: {
    backgroundColor: "#1F4D3A",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 40,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});