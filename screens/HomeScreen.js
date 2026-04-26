import React, { useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, Animated, Dimensions, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

const { width } = Dimensions.get('window');

const C = {
  purpleDark:   '#1A0B2E',
  purpleMid:    '#5A189A',
  purpleLight:  '#9D4EDD',
  purpleBright: '#9810fa',
  greenDark:    '#0B3D2E',
  greenMid:     '#2ECC71',
  greenNeon:    '#39FF14',
  black:        '#0D0D0D',
  white:        '#EAEAEA',
  cardBg:       '#ffffff',
  cardBorder:   '#cbced4',
  bg:           '#f5f5f5',
};

// ─── SHARED TAB BAR ──────────────────────────────────────────────────────────
export function TabBar({ activeTab, onTabChange }) {
  const tabs = [
    { key: 'home',  label: 'Início', icon: 'home',         lib: 'ion' },
    { key: 'virus', label: 'Vírus',  icon: 'virus',        lib: 'mci' },
    { key: 'team',  label: 'Equipe', icon: 'account-group',lib: 'mci' },
  ];

  return (
    <View style={s.tabBar}>
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        const Icon = tab.lib === 'ion' ? Ionicons : MaterialCommunityIcons;
        const iconName =
          tab.lib === 'ion' && tab.key === 'home'
            ? active ? 'home' : 'home-outline'
            : tab.icon;

        return (
          <TouchableOpacity
            key={tab.key}
            style={s.tabItem}
            activeOpacity={0.75}
            onPress={() => onTabChange(tab.key)}
          >
            <Icon name={iconName} size={23} color={active ? C.greenNeon : C.white} />
            <Text style={[s.tabLabel, active && s.tabLabelActive]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─── HEADER ──────────────────────────────────────────────────────────────────
function Header({ fadeAnim, slideAnim, isMuted, toggleMute }) {
  return (
    <View style={s.header}>
      <Animated.View style={[s.headerTop, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <View style={s.logoRow}>
          <MaterialCommunityIcons name="dna" size={28} color={C.white} style={{ marginRight: 8 }} />
          <View>
            <Text style={s.logoText}>BioQuest</Text>
            <Text style={s.levelText}>Nível 1 · Iniciante</Text>
          </View>
        </View>
        <View style={s.statsRow}>
          <TouchableOpacity onPress={toggleMute} style={s.muteBtn}>
            <MaterialCommunityIcons
              name={isMuted ? 'volume-off' : 'volume-high'}
              size={18}
              color={C.white}
            />
          </TouchableOpacity>
          <View style={s.statBadge}>
            <Text style={s.statText}>⭐ 1250</Text>
          </View>
          <View style={[s.statBadge, { backgroundColor: 'rgba(255,255,255,0.25)', marginLeft: 8 }]}>
            <MaterialCommunityIcons name="diamond-stone" size={13} color={C.white} />
            <Text style={s.statText}>7</Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

// ─── HERO BANNER ─────────────────────────────────────────────────────────────
function HeroBanner({ scaleAnim }) {
  return (
    <Animated.View style={[s.heroBanner, { transform: [{ scale: scaleAnim }] }]}>
      <LinearGradient
        colors={[C.purpleDark, C.purpleMid, C.purpleLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={s.heroGradient}
      >
        <View style={s.heroCircle1} />
        <View style={s.heroCircle2} />
        <View style={s.heroNeonBorder} />
        <View style={s.heroContent}>
          <View style={s.newBadge}>
            <Ionicons name="flash" size={11} color={C.white} />
            <Text style={s.newBadgeText}>NOVO!</Text>
          </View>
          <Text style={s.heroTitle}>Pronto para a aventura?</Text>
          <Text style={s.heroSub}>Desbloqueie novos mundos aprendendo!</Text>
        </View>
        <MaterialCommunityIcons name="virus" size={80} color="rgba(157,78,221,0.6)" style={s.heroDecorIcon} />
      </LinearGradient>
    </Animated.View>
  );
}

// ─── MISSION CARD ─────────────────────────────────────────────────────────────
function MissionCard({ iconName, iconBg, title, xp, xpColor, xpBg, description, tags, actionLabel, actionIcon, actionStyle, delay, onPress }) {
  const slideAnim = useRef(new Animated.Value(50)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 450, delay, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, delay, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[s.missionCard, { opacity: fadeAnim, transform: [{ translateX: slideAnim }] }]}>
      <View style={[s.missionAccentBar, { backgroundColor: actionStyle === 'filled' ? C.purpleLight : C.greenMid }]} />
      <View style={[s.missionIconBox, { backgroundColor: iconBg }]}>
        <MaterialCommunityIcons name={iconName} size={26} color={C.white} />
      </View>
      <View style={s.missionBody}>
        <View style={s.missionTitleRow}>
          <Text style={s.missionTitle} numberOfLines={1}>{title}</Text>
          <View style={[s.xpBadge, { backgroundColor: xpBg }]}>
            <Text style={[s.xpText, { color: xpColor }]}>{xp}</Text>
          </View>
        </View>
        <Text style={s.missionDesc} numberOfLines={2}>{description}</Text>
        <View style={s.tagsRow}>
          {tags.map((tag, i) => (
            <View key={i} style={[s.tag, { backgroundColor: tag.bg }]}>
              <MaterialCommunityIcons name={tag.icon} size={11} color={tag.color} />
              <Text style={[s.tagText, { color: tag.color }]}>{tag.label}</Text>
            </View>
          ))}
        </View>
      </View>
      <TouchableOpacity
        style={[s.actionBtn, actionStyle === 'filled'
          ? { backgroundColor: C.purpleBright }
          : { borderWidth: 2, borderColor: C.greenMid }]}
        activeOpacity={0.75}
        onPress={onPress}
      >
        <MaterialCommunityIcons
          name={actionIcon} size={13}
          color={actionStyle === 'filled' ? C.white : C.greenMid}
          style={{ marginRight: 4 }}
        />
        <Text style={[s.actionText, { color: actionStyle === 'filled' ? C.white : C.greenMid }]}>
          {actionLabel}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── ACHIEVEMENT BADGE ────────────────────────────────────────────────────────
function AchievementBadge({ iconName, iconLib = 'mci', label, glowColor, unlocked, delay }) {
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 400, delay, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, delay, tension: 50, friction: 7, useNativeDriver: true }),
    ]).start();
  }, []);

  const renderIcon = () => {
    if (!unlocked) return <MaterialCommunityIcons name="lock-outline" size={28} color="#bbb" />;
    if (iconLib === 'ion')  return <Ionicons name={iconName} size={28} color={glowColor} />;
    if (iconLib === 'fa5')  return <FontAwesome5 name={iconName} size={24} color={glowColor} />;
    return <MaterialCommunityIcons name={iconName} size={28} color={glowColor} />;
  };

  return (
    <Animated.View style={[s.achievement, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }, unlocked && { borderColor: glowColor }]}>
      <View style={s.achievementEmoji}>{renderIcon()}</View>
      <Text style={[s.achievementLabel, !unlocked && { color: '#999' }]}>{label}</Text>
    </Animated.View>
  );
}

// ─── MAIN SCREEN ─────────────────────────────────────────────────────────────
export default function HomeScreen({ activeTab, onTabChange, isMuted, toggleMute })  {
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-24)).current;
  const scaleAnim = useRef(new Animated.Value(0.93)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 55, friction: 8, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 55, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor={C.purpleLight} />
      <Header fadeAnim={fadeAnim} slideAnim={slideAnim} isMuted={isMuted} toggleMute={toggleMute} />

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>
        <HeroBanner scaleAnim={scaleAnim} />

        {/* Missões */}
        <View style={s.sectionHeader}>
          <View style={s.sectionTitleRow}>
            <MaterialCommunityIcons name="trophy-outline" size={20} color={C.purpleLight} />
            <Text style={s.sectionTitle}>Missões Disponíveis</Text>
          </View>
          <View style={s.newCountBadge}>
            <Ionicons name="sparkles" size={12} color={C.white} style={{ marginRight: 4 }} />
            <Text style={s.newCountText}>2 Novas!</Text>
          </View>
        </View>

        <MissionCard
          iconName="virus" iconBg={C.purpleBright}
          title="Mundo dos Vírus"
          xp="+200 XP" xpColor={C.white} xpBg="#00c951"
          description="Desvende os segredos dos invasores microscópicos!"
          tags={[
            { label: 'Fácil',  icon: 'check-circle',  color: C.greenDark, bg: '#00c95036' },
            { label: '15 min', icon: 'clock-outline',  color: C.purpleDark, bg: '#5900ff3d' },
          ]}
          actionLabel="Jogar!" actionIcon="gamepad-variant" actionStyle="filled"
          onPress={() => onTabChange('virus')}
          delay={120}
        />

        <MissionCard
          iconName="account-group" iconBg={C.greenMid}
          title="Compartilhe com amigos"
          xp="+90 XP" xpColor={C.white} xpBg="#00c951"
          description="Inicie o contágio e compartilhe o BioQuest com seus amigos"
          tags={[
            { label: 'Info',   icon: 'information-outline', color: C.purpleLight, bg: '#5900ff3d' },
            { label: 'Rápido', icon: 'lightning-bolt',       color: C.greenDark,  bg: '#00c95036' },
          ]}
          actionLabel="Ver" actionIcon="eye-outline" actionStyle="outline"
          delay={240}
        />

        {/* Conquistas */}
        <View style={[s.sectionHeader, { marginTop: 8 }]}>
          <View style={s.sectionTitleRow}>
            <MaterialCommunityIcons name="trophy" size={20} color={C.greenMid} />
            <Text style={s.sectionTitle}>Suas Conquistas</Text>
          </View>
        </View>

        <View style={s.achievementsRow}>
          <AchievementBadge iconName="target" iconLib="mci" label="Primeira Missão" glowColor={C.purpleLight} unlocked delay={300} />
          <AchievementBadge iconName="fire"   iconLib="mci" label="7 Dias Seguidos" glowColor={C.greenMid}    unlocked delay={420} />
          <AchievementBadge label="Bloqueado" unlocked={false} delay={540} />
        </View>

        <View style={{ height: 28 }} />
      </ScrollView>

      <TabBar activeTab={activeTab} onTabChange={onTabChange} />
    </View>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: C.bg },
  header:            { backgroundColor: C.purpleMid, paddingTop: 14, paddingHorizontal: 18, paddingBottom: 14 },
  headerTop:         { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logoRow:           { flexDirection: 'row', alignItems: 'center' },
  logoText:          { fontSize: 22, fontWeight: '900', color: C.white, letterSpacing: 0.5 },
  levelText:         { fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 2, fontWeight: '800' },
  statsRow:          { flexDirection: 'row', alignItems: 'center' },
  statBadge:         { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5 },
  statText:          { fontSize: 13, fontWeight: '700', color: C.white },
  missionBanner:     { flexDirection: 'row', alignItems: 'center', marginTop: 10, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7 },
  missionBannerText: { fontSize: 12.5, color: 'rgba(255,255,255,0.85)', fontWeight: '600' },


  scroll:        { flex: 1 },
  scrollContent: { padding: 16 },

  heroBanner:     { borderRadius: 20, overflow: 'hidden', marginBottom: 22, elevation: 10, shadowColor: C.purpleLight, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 14 },
  heroGradient:   { height: 165, padding: 20, justifyContent: 'center', overflow: 'hidden' },
  heroCircle1:    { position: 'absolute', right: -40, top: -50, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(157,78,221,0.2)' },
  heroCircle2:    { position: 'absolute', right: 40, bottom: -60, width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(46,204,113,0.08)' },
  heroNeonBorder: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 2.5, backgroundColor: C.greenMid, opacity: 0.8 },
  heroContent: { zIndex: 2, maxWidth: '72%', paddingLeft: 8 },
  heroDecorIcon:  { position: 'absolute', right: 12, bottom: 8 },
  newBadge:       { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#00c951', borderRadius: 12, paddingHorizontal: 9, paddingVertical: 4, alignSelf: 'flex-start', marginBottom: 10 },
  newBadgeText:   { fontSize: 10, fontWeight: '900', color: C.white, letterSpacing: 0.8 },
  heroTitle:      { fontSize: 22, fontWeight: '900', color: C.white, marginBottom: 5 },
  heroSub:        { fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 18 },

  sectionHeader:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  sectionTitle:    { fontSize: 17, fontWeight: '800', color: C.purpleDark },
  newCountBadge:   { flexDirection: 'row', alignItems: 'center', backgroundColor: C.purpleBright, borderRadius: 16, paddingHorizontal: 10, paddingVertical: 4 },
  newCountText:    { fontSize: 12, fontWeight: '700', color: C.white },

  missionCard:     { backgroundColor: '#ffffff', borderRadius: 16, padding: 14, marginBottom: 12, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: C.cardBorder, elevation: 4, shadowColor: '#aaa', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 6, overflow: 'hidden' },
  missionAccentBar:{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3 },
  missionIconBox:  { width: 50, height: 50, borderRadius: 13, justifyContent: 'center', alignItems: 'center', marginRight: 12, marginLeft: 6 },
  missionBody:     { flex: 1 },
  missionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  missionTitle:    { fontSize: 14, fontWeight: '800', color: C.purpleDark, flexShrink: 1 },
  xpBadge:         { borderRadius: 10, paddingHorizontal: 7, paddingVertical: 2 },
  xpText:          { fontSize: 11, fontWeight: '800' },
  missionDesc:     { fontSize: 11.5, color: '#555', marginBottom: 8, lineHeight: 16 },
  tagsRow:         { flexDirection: 'row', gap: 6 },
  tag:             { flexDirection: 'row', alignItems: 'center', gap: 3, borderRadius: 10, paddingHorizontal: 7, paddingVertical: 3 },
  tagText:         { fontSize: 10.5, fontWeight: '600' },
  actionBtn:       { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginLeft: 8, minWidth: 74 },
  actionText:      { fontSize: 12, fontWeight: '700' },

  achievementsRow:  { flexDirection: 'row', gap: 10 },
  achievement:      { flex: 1, borderRadius: 16, padding: 14, alignItems: 'center', justifyContent: 'center', minHeight: 92, backgroundColor: '#ffffff', borderWidth: 1.5, borderColor: C.cardBorder, elevation: 3, shadowColor: '#aaa', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.12, shadowRadius: 4 },
  achievementEmoji: { alignItems: 'center', justifyContent: 'center', marginBottom: 7 },
  achievementLabel: { fontSize: 11, fontWeight: '700', color: C.purpleDark, textAlign: 'center' },

  tabBar: { flexDirection: 'row', paddingBottom: Platform.OS === 'ios' ? 20 : 8, paddingTop: 10, backgroundColor: C.purpleMid },
  tabItem:       { flex: 1, alignItems: 'center', gap: 3 },
  tabLabel:      { fontSize: 10.5, color: C.white, fontWeight: '600' },
  tabLabelActive:{ color: C.greenNeon, fontWeight: '800' },

  muteBtn: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20, padding: 6, marginRight: 8 },
});
