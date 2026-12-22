
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";

const COLORS = {
  background: "#FFF9F2",
  primary: "#F28B62",
  dark: "#34313D",
  muted: "#89838E",
  white: "#FFFFFF",
  blue: "#DCEBFA",
  green: "#DDF0E2",
  yellow: "#FFF0C9",
  pink: "#FBE1E5",
};

export default function App() {
  const [activeTab, setActiveTab] = useState("Accueil");

  const tabs = [
    { name: "Accueil", icon: "⌂" },
    { name: "Calendrier", icon: "▦" },
    { name: "Enfants", icon: "♡" },
    { name: "Tâches", icon: "✓" },
  ];

  const renderContent = () => {
    if (activeTab === "Calendrier") {
      return (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Mon calendrier</Text>
          <Text style={styles.muted}>
            Retrouvez les jours de garde, les activités et les événements de
            chaque enfant.
          </Text>
          <View style={styles.event}>
            <Text style={styles.eventDate}>LUNDI</Text>
            <Text style={styles.eventTitle}>Organisation familiale</Text>
            <Text style={styles.muted}>Votre planning apparaîtra ici.</Text>
          </View>
        </View>
      );
    }

    if (activeTab === "Enfants") {
      return (
        <View>
          <Text style={styles.sectionTitle}>Ma famille</Text>
          <View style={styles.childCard}>
            <View style={[styles.avatar, { backgroundColor: COLORS.pink }]}>
              <Text style={styles.avatarText}>L</Text>
            </View>
            <View style={styles.childInfo}>
              <Text style={styles.cardTitle}>Lina</Text>
              <Text style={styles.muted}>Planning et informations</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
          <View style={styles.childCard}>
            <View style={[styles.avatar, { backgroundColor: COLORS.blue }]}>
              <Text style={styles.avatarText}>N</Text>
            </View>
            <View style={styles.childInfo}>
              <Text style={styles.cardTitle}>Noé</Text>
              <Text style={styles.muted}>Planning et informations</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </View>
          <Text style={styles.note}>
            Exemples de démonstration : vous pourrez créer votre propre famille.
          </Text>
        </View>
      );
    }

    if (activeTab === "Tâches") {
      return (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Les tâches familiales</Text>
          <Text style={styles.muted}>
            Courses, rendez-vous, devoirs et organisation du quotidien.
          </Text>
          <View style={styles.task}>
            <Text style={styles.taskCheck}>○</Text>
            <Text style={styles.taskText}>Préparer les affaires des enfants</Text>
          </View>
          <View style={styles.task}>
            <Text style={styles.taskCheck}>○</Text>
            <Text style={styles.taskText}>Organiser la semaine</Text>
          </View>
          <View style={styles.task}>
            <Text style={styles.taskCheck}>○</Text>
            <Text style={styles.taskText}>Prévoir les courses</Text>
          </View>
        </View>
      );
    }

    return (
      <>
        <View style={styles.welcome}>
          <Text style={styles.eyebrow}>VOTRE FAMILLE, PLUS SEREINE</Text>
          <Text style={styles.heading}>Bonjour ! 👋</Text>
          <Text style={styles.subtitle}>
            Toute votre organisation familiale au même endroit.
          </Text>
        </View>

        <View style={styles.assistant}>
          <Text style={styles.assistantIcon}>✦</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.assistantTitle}>Mon assistant familial</Text>
            <Text style={styles.assistantText}>
              Besoin d'un coup de main pour organiser votre journée ?
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </View>

        <Text style={styles.sectionTitle}>Mon quotidien</Text>
        <View style={styles.grid}>
          <View style={[styles.tile, { backgroundColor: COLORS.blue }]}>
            <Text style={styles.tileIcon}>▦</Text>
            <Text style={styles.tileTitle}>Calendrier</Text>
            <Text style={styles.tileText}>Gardes et événements</Text>
          </View>
          <View style={[styles.tile, { backgroundColor: COLORS.pink }]}>
            <Text style={styles.tileIcon}>♡</Text>
            <Text style={styles.tileTitle}>Mes enfants</Text>
            <Text style={styles.tileText}>Leur espace personnel</Text>
          </View>
          <View style={[styles.tile, { backgroundColor: COLORS.green }]}>
            <Text style={styles.tileIcon}>✓</Text>
            <Text style={styles.tileTitle}>Mes tâches</Text>
            <Text style={styles.tileText}>À faire au quotidien</Text>
          </View>
          <View style={[styles.tile, { backgroundColor: COLORS.yellow }]}>
            <Text style={styles.tileIcon}>▤</Text>
            <Text style={styles.tileTitle}>Mes documents</Text>
            <Text style={styles.tileText}>Tout retrouver facilement</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Cette semaine</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Votre organisation</Text>
          <Text style={styles.muted}>
            Votre calendrier familial apparaîtra ici une fois votre compte
            configuré.
          </Text>
        </View>
      </>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>
            FAMILY<Text style={styles.logoAccent}> HUB</Text>
          </Text>
          <Text style={styles.headerSubtitle}>Ensemble, plus simplement.</Text>
        </View>
        <View style={styles.profile}>
          <Text style={styles.profileText}>♥</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {renderContent()}
        <Text style={styles.footer}>
          FAMILY HUB · La vie de famille simplifiée
        </Text>
      </ScrollView>

      <View style={styles.navigation}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.name}
            style={styles.navItem}
            onPress={() => setActiveTab(tab.name)}
          >
            <Text
              style={[
                styles.navIcon,
                activeTab === tab.name && styles.navActive,
              ]}
            >
              {tab.icon}
            </Text>
            <Text
              style={[
                styles.navLabel,
                activeTab === tab.name && styles.navActive,
              ]}
            >
              {tab.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: 22,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: 23,
    fontWeight: "900",
    color: COLORS.dark,
    letterSpacing: 1,
  },
  logoAccent: { color: COLORS.primary },
  headerSubtitle: { color: COLORS.muted, fontSize: 12, marginTop: 3 },
  profile: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: COLORS.pink,
    alignItems: "center",
    justifyContent: "center",
  },
  profileText: { color: COLORS.primary, fontSize: 21 },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 30 },
  welcome: { marginBottom: 22, marginTop: 8 },
  eyebrow: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  heading: {
    color: COLORS.dark,
    fontSize: 31,
    fontWeight: "800",
    marginTop: 8,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    marginTop: 6,
    lineHeight: 21,
  },
  assistant: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 17,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
  },
  assistantIcon: { fontSize: 27, color: COLORS.primary, marginRight: 13 },
  assistantTitle: { color: COLORS.dark, fontWeight: "800", fontSize: 15 },
  assistantText: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: COLORS.dark,
    marginBottom: 13,
    marginTop: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  tile: {
    width: "48%",
    minHeight: 135,
    borderRadius: 19,
    padding: 15,
    marginBottom: 12,
  },
  tileIcon: { fontSize: 25, color: COLORS.dark, marginBottom: 12 },
  tileTitle: { fontSize: 14, fontWeight: "800", color: COLORS.dark },
  tileText: { fontSize: 11, color: COLORS.muted, marginTop: 5 },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 19,
    padding: 18,
    marginBottom: 18,
  },
  cardTitle: { fontSize: 16, fontWeight: "800", color: COLORS.dark },
  muted: { color: COLORS.muted, fontSize: 13, lineHeight: 20, marginTop: 7 },
  event: {
    backgroundColor: COLORS.blue,
    borderRadius: 14,
    padding: 14,
    marginTop: 17,
  },
  eventDate: { fontSize: 10, color: COLORS.muted, fontWeight: "800" },
  eventTitle: {
    fontSize: 14,
    color: COLORS.dark,
    fontWeight: "800",
    marginTop: 6,
  },
  childCard: {
    backgroundColor: COLORS.white,
    padding: 15,
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: COLORS.dark, fontSize: 21, fontWeight: "800" },
  childInfo: { flex: 1, marginLeft: 13 },
  arrow: { fontSize: 26, color: COLORS.primary },
  note: { color: COLORS.muted, fontSize: 11, lineHeight: 17, marginTop: 8 },
  task: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F1EDF0",
  },
  taskCheck: { color: COLORS.primary, fontSize: 23, marginRight: 12 },
  taskText: { color: COLORS.dark, fontSize: 13 },
  footer: {
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 15,
  },
  navigation: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: COLORS.white,
    paddingTop: 12,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: "#F0EAE5",
  },
  navItem: { alignItems: "center", minWidth: 65 },
  navIcon: { fontSize: 21, color: COLORS.muted },
  navLabel: { fontSize: 10, color: COLORS.muted, marginTop: 4 },
  navActive: { color: COLORS.primary, fontWeight: "800" },
});
