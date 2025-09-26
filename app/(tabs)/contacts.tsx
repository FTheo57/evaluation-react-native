import React from "react";
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Linking,
  ScrollView,
} from "react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import { Contact } from "../../types";

const contacts: Contact[] = [
  {
    id: "1",
    name: "Service Technique",
    phone: "01 23 45 67 89",
    role: "Démontage feux tricolores",
  },
  {
    id: "2",
    name: "Police Municipale",
    phone: "01 23 45 67 90",
    role: "Sécurisation du trafic",
  },
  {
    id: "3",
    name: "SNCF Réseau",
    phone: "01 23 45 67 91",
    role: "Traversée de voies ferrées",
  },
  {
    id: "4",
    name: "DDE (Direction Départementale)",
    phone: "01 23 45 67 92",
    role: "Autorisation de couper les routes",
  },
  {
    id: "5",
    name: "Mairie",
    phone: "01 23 45 67 93",
    role: "Coordination générale",
  },
];

export default function ContactsScreen() {
  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone}`);
  };

  const renderContact = (contact: Contact) => (
    <ThemedView style={styles.contactCard} key={contact.id}>
      <View style={styles.contactInfo}>
        <ThemedText type="subtitle" style={styles.contactName}>
          {contact.name}
        </ThemedText>
        <ThemedText style={styles.contactRole}>{contact.role}</ThemedText>
        <ThemedText style={styles.contactPhone}>{contact.phone}</ThemedText>
      </View>
      <TouchableOpacity
        style={styles.callButton}
        onPress={() => handleCall(contact.phone)}
      >
        <Ionicons name="call" size={20} color="white" />
      </TouchableOpacity>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>
          Contacts Utiles
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Liste des contacts fixes pour le transport exceptionnel
        </ThemedText>
      </View>
      <ScrollView
        contentContainerStyle={styles.contactsList}
        showsVerticalScrollIndicator={false}
      >
        {contacts.map(renderContact)}
        <View style={{ height: 32 }} />
      </ScrollView>
      <ThemedView style={styles.infoCard}>
        <Ionicons name="information-circle" size={24} color="#007AFF" />
        <View style={styles.infoText}>
          <ThemedText style={styles.infoTitle}>Information</ThemedText>
          <ThemedText style={styles.infoDescription}>
            Ces contacts sont prédéfinis et ne peuvent pas être modifiés.
            Appuyez sur l'icône téléphone pour appeler directement.
          </ThemedText>
        </View>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#e9ecef",
  },
  title: { marginBottom: 8 },
  subtitle: { fontSize: 14, color: "#666", lineHeight: 20 },
  contactsList: { padding: 20 },
  contactCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  contactInfo: { flex: 1 },
  contactName: { fontWeight: "600", marginBottom: 4 },
  contactRole: { fontSize: 14, color: "#666", marginBottom: 6 },
  contactPhone: { fontSize: 14, color: "#007AFF", fontWeight: "500" },
  callButton: {
    backgroundColor: "#007AFF",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 12,
  },
  infoCard: {
    margin: 20,
    padding: 16,
    backgroundColor: "white",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  infoText: { flex: 1, marginLeft: 12 },
  infoTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
    color: "#333",
  },
  infoDescription: { fontSize: 14, color: "#666", lineHeight: 20 },
});
