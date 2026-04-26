import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, Animated, Dimensions, Platform,
  Modal, TextInput, KeyboardAvoidingView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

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
  textDark:     '#1A0B2E',
  textMid:      '#555',
};

// ─── TAB BAR ─────────────────────────────────────────────────────────────────
export function TabBar({ activeTab, onTabChange }) {
  const tabs = [
    { key: 'home',  label: 'Início', icon: 'home',          lib: 'ion' },
    { key: 'virus', label: 'Vírus',  icon: 'virus',         lib: 'mci' },
    { key: 'team',  label: 'Equipe', icon: 'account-group', lib: 'mci' },
  ];

  return (
    <View style={s.tabBar}>
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        const Icon   = tab.lib === 'ion' ? Ionicons : MaterialCommunityIcons;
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
function Header({ isMuted, toggleMute, onTabChange }) {
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 55, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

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
          <TouchableOpacity onPress={() => onTabChange('home')} style={s.backBtn}>
            <Ionicons name="arrow-back" size={20} color={C.white} />
          </TouchableOpacity>

          <TouchableOpacity onPress={toggleMute} style={s.muteBtn}>
            <MaterialCommunityIcons
              name={isMuted ? 'volume-off' : 'volume-high'}
              size={18}
              color={C.white}
            />
          </TouchableOpacity>
          <View style={s.statBadge}>
            <Ionicons name="star" size={14} color="#FFD700" />
            <Text style={s.statText}>1250</Text>
          </View>
        </View>

      </Animated.View>

      <View style={s.missionBanner}>
        <Text style={s.missionBannerText}>🧬 Descubra os componentes que compõe o vírus</Text>
      </View>
    </View>
  );
}

// ─── Componentes disponíveis ──────────────────────────────────────────────────
const COMPONENTS = [
  { id: 'dna',      label: 'Material\nGenético', icon: 'dna',                 color: C.purpleLight,  glow: '#9D4EDD' },
  { id: 'envelope', label: 'Envelope',            icon: 'image-filter-frames', color: C.purpleMid,    glow: '#7c3aed' },
  { id: 'spikes',   label: 'Proteínas\nSpikes',   icon: 'bacteria-outline',    color: C.purpleBright, glow: '#a855f7' },
  { id: 'membrane', label: 'Membrana',             icon: 'circle-half-full',    color: C.greenMid,     glow: C.greenNeon },
];

// ─── Atributos ────────────────────────────────────────────────────────────────
const ATTRIBUTES = [
  { id: 'infection',   label: 'Taxa de Infecção',         icon: 'virus',                color: '#e74c3c',     components: ['dna','spikes']     },
  { id: 'replication', label: 'Velocidade de Replicação',  icon: 'lightning-bolt',       color: '#f59e0b',     components: ['dna','envelope']   },
  { id: 'lethality',   label: 'Letalidade',                icon: 'skull-outline',        color: C.purpleLight, components: ['spikes','membrane'] },
  { id: 'days',        label: 'Dias infeccionado',         icon: 'emoticon-sick-outline', color: C.greenMid,   components: ['envelope','membrane'] },
];

function calcValue(attr, active) {
  const hits = attr.components.filter(c => active.includes(c)).length;
  return hits === 0 ? 0 : hits === 1 ? 35 : 75;
}

// ─── Vírus central ────────────────────────────
function VirusPreview({ active, virusName }) {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const boomAnim   = useRef(new Animated.Value(1)).current;
  const prevCount  = useRef(active.length);

  // Rotação contínua — nunca para, isInteraction:false evita pausas do JS thread
  useEffect(() => {
    const spin = () => {
      rotateAnim.setValue(0);
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 12000,
        useNativeDriver: true,
        isInteraction: false,
      }).start(({ finished }) => { if (finished) spin(); });
    };
    spin();
  }, []);

  // Boom ao mudar componentes — em boomAnim separado, não toca rotateAnim
  useEffect(() => {
    if (active.length !== prevCount.current) {
      prevCount.current = active.length;
      Animated.sequence([
        Animated.timing(boomAnim, { toValue: 1.3, duration: 120, useNativeDriver: true, isInteraction: false }),
        Animated.spring(boomAnim, { toValue: 1, tension: 200, friction: 6, useNativeDriver: true, isInteraction: false }),
      ]).start();
    }
  }, [active]);

  const rotate      = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const hasDNA      = active.includes('dna');
  const hasEnvelope = active.includes('envelope');
  const hasSpikes   = active.includes('spikes');
  const hasMembrane = active.includes('membrane');

  return (
    <View style={s.virusContainer}>
      <View style={s.virusOrbit}>
        {/* Anel verde tracejado + bolinhas roxas giram JUNTOS no mesmo Animated.View */}
        <Animated.View style={[s.virusSpinLayer, { transform: [{ rotate }] }]}>
          {/* Anel */}
          <View style={[s.virusRing, { borderColor: hasMembrane ? C.greenMid : 'rgba(180,180,180,0.2)' }]} />
          {/* Bolinhas roxas ao redor — só visíveis com spikes */}
          {hasSpikes && [...Array(12)].map((_, i) => {
            const rad = (i * 30 * Math.PI) / 180;
            const r   = 82;
            return (
              <View key={i} style={{
                position: 'absolute',
                width: 11, height: 11, borderRadius: 5.5,
                backgroundColor: 'rgba(157,78,221,0.85)',
                left: '50%', top: '50%',
                marginLeft: Math.cos(rad) * r - 5.5,
                marginTop:  Math.sin(rad) * r - 5.5,
              }} />
            );
          })}
        </Animated.View>

        {/* Núcleo — só faz boom, não gira */}
        <Animated.View style={[s.virusOuter, { backgroundColor: hasEnvelope ? 'rgba(90,24,154,0.4)' : 'rgba(180,180,180,0.15)', transform: [{ scale: boomAnim }] }]} />
        <Animated.View style={[s.virusCore,  { backgroundColor: hasDNA ? 'rgba(152,16,250,0.7)' : 'rgba(200,200,200,0.3)', transform: [{ scale: boomAnim }] }]}>
          {hasDNA && <MaterialCommunityIcons name="dna" size={44} color="rgba(255,255,255,0.6)" />}
        </Animated.View>
      </View>

      {/* Nome / hint abaixo */}
      <View style={s.virusNameRow}>
        {virusName ? (
          <Text style={s.virusNameDisplay} numberOfLines={1}>{virusName}</Text>
        ) : (
          active.length === 0 && <Text style={s.virusEmptyHint}>Ative os componentes!</Text>
        )}
      </View>
    </View>
  );
}

// ─── Botão de componente ──────────────────────────────────────────────────────
function ComponentButton({ comp, isActive, onPress }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(glowAnim, { toValue: isActive ? 1 : 0, duration: 300, useNativeDriver: false }).start();
  }, [isActive]);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.88, duration: 100, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 200, friction: 6, useNativeDriver: true }),
    ]).start();
    onPress();
  };

  const borderColor = glowAnim.interpolate({ inputRange: [0, 1], outputRange: ['#ccc', comp.glow] });

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.85} style={s.compWrapper}>
      <Animated.View style={[s.compBtn, { transform: [{ scale: scaleAnim }], borderColor }]}>
        <LinearGradient
          colors={isActive ? [comp.color, comp.color + 'bb'] : ['#e8e8e8', '#d0d0d0']}
          style={s.compGradient}
        >
          <MaterialCommunityIcons name={comp.icon} size={26} color={isActive ? '#fff' : '#999'} />
        </LinearGradient>
        {isActive && (
          <View style={[s.compCheck, { backgroundColor: comp.glow }]}>
            <Ionicons name="checkmark" size={9} color="#fff" />
          </View>
        )}
      </Animated.View>
      <Text style={[s.compLabel, { color: isActive ? comp.color : '#999' }]}>{comp.label}</Text>
    </TouchableOpacity>
  );
}

// ─── Barra de atributo ────────────────────────────────────────────────────────
function AttributeBar({ attr, value }) {
  const barAnim   = useRef(new Animated.Value(0)).current;
  const glowAnim  = useRef(new Animated.Value(0)).current;
  const prevValue = useRef(0);

  useEffect(() => {
    Animated.timing(barAnim, { toValue: value / 100, duration: 600, useNativeDriver: false }).start();

    if (value === 75 && prevValue.current < 75) {
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 200, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 200, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 1, duration: 200, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 300, useNativeDriver: false }),
      ]).start();
    }
    prevValue.current = value;
  }, [value]);

  const barWidth    = barAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  const glowOpacity = glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 0.4] });

  return (
    <View style={s.attrRow}>
      <View style={s.attrIconBox}>
        <MaterialCommunityIcons name={attr.icon} size={22} color={attr.color} />
      </View>
      <View style={{ flex: 1 }}>
        <View style={s.attrLabelRow}>
          <Text style={s.attrLabel}>{attr.label}</Text>
          <Text style={[s.attrPct, { color: value > 0 ? attr.color : '#bbb' }]}>{value}%</Text>
        </View>
        <View style={s.attrTrack}>
          <Animated.View style={[s.attrFill, { width: barWidth, backgroundColor: attr.color }]} />
          <Animated.View style={[StyleSheet.absoluteFillObject, { backgroundColor: attr.color, opacity: glowOpacity, borderRadius: 4 }]} />
        </View>
      </View>
    </View>
  );
}

// ─── MODAL DE NOME DO VÍRUS ───────────────────────────────────────────────────
function NameVirusModal({ visible, currentName, onConfirm, onCancel }) {
  const [inputValue, setInputValue] = useState(currentName || '');
  const slideAnim = useRef(new Animated.Value(300)).current;
  const fadeAnim  = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setInputValue(currentName || '');
      Animated.parallel([
        Animated.timing(fadeAnim,  { toValue: 1, duration: 250, useNativeDriver: true }),
        Animated.spring(slideAnim, { toValue: 0, tension: 65, friction: 9, useNativeDriver: true }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(fadeAnim,  { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 300, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [visible]);

  const handleConfirm = () => {
    const trimmed = inputValue.trim();
    if (trimmed.length > 0) {
      onConfirm(trimmed);
    }
  };

  const suggestions = ['Virus-X', 'Nexovira', 'Pandemia-7', 'BioHex'];

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onCancel}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Animated.View style={[s.modalOverlay, { opacity: fadeAnim }]}>
          <TouchableOpacity style={StyleSheet.absoluteFill} onPress={onCancel} activeOpacity={1} />
          <Animated.View style={[s.modalSheet, { transform: [{ translateY: slideAnim }] }]}>

            {/* Handle */}
            <View style={s.modalHandle} />

            {/* Ícone + título */}
            <View style={s.modalIconRow}>
              <LinearGradient colors={[C.purpleLight, C.purpleBright]} style={s.modalIconBg}>
                <MaterialCommunityIcons name="pencil-outline" size={26} color="#fff" />
              </LinearGradient>
            </View>
            <Text style={s.modalTitle}>Nomeie seu Vírus</Text>
            <Text style={s.modalSubtitle}>Escolha um nome único para a sua criação!</Text>

            {/* Input */}
            <View style={s.inputWrapper}>
              <MaterialCommunityIcons name="virus-outline" size={20} color={C.purpleMid} style={{ marginLeft: 12 }} />
              <TextInput
                style={s.nameInput}
                value={inputValue}
                onChangeText={setInputValue}
                placeholder="Ex: Nexovira-9..."
                placeholderTextColor="#bbb"
                maxLength={24}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleConfirm}
                underlineColorAndroid="transparent"
                selectionColor={C.purpleMid}
              />
              {inputValue.length > 0 && (
                <TouchableOpacity onPress={() => setInputValue('')} style={{ marginRight: 10 }}>
                  <Ionicons name="close-circle" size={18} color="#ccc" />
                </TouchableOpacity>
              )}
            </View>
            <Text style={s.charCounter}>{inputValue.trim().length}/24 caracteres</Text>

            {/* Sugestões rápidas */}
            <Text style={s.suggestionsLabel}>Sugestões rápidas</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.suggestionsScroll} contentContainerStyle={{ gap: 8, paddingHorizontal: 20 }}>
              {suggestions.map(s_ => (
                <TouchableOpacity key={s_} style={s.suggestionChip} onPress={() => setInputValue(s_)}>
                  <Text style={s.suggestionChipText}>{s_}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Botões */}
            <View style={s.modalBtns}>
              <TouchableOpacity style={s.cancelBtn} onPress={onCancel}>
                <Text style={s.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={inputValue.trim().length > 0 ? 0.8 : 1}
                onPress={handleConfirm}
                style={{ flex: 1 }}
              >
                <LinearGradient
                  colors={inputValue.trim().length > 0 ? [C.purpleLight, C.purpleBright] : ['#ddd', '#ccc']}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                  style={s.confirmBtn}
                >
                  <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
                  <Text style={s.confirmBtnText}>Confirmar</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

          </Animated.View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ─── TELA PRINCIPAL ───────────────────────────────────────────────────────────
export default function CreateVirusScreen({ activeTab, onTabChange, isMuted, toggleMute }) {
  const [activeComponents, setActiveComponents] = useState([]);
  const [virusName, setVirusName]               = useState('');
  const [nameModalVisible, setNameModalVisible] = useState(false);

  const toggleComponent = (id) =>
    setActiveComponents(prev =>
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );

  const activeCount     = activeComponents.length;
  const totalComponents = COMPONENTS.length;

  // Pode avançar com pelo menos 1 componente ativo
  const canAdvance = activeCount > 0;

  const handleAdvance = () => {
    if (canAdvance) {
      console.log('Avançando com:', { virusName, components: activeComponents });
    }
  };

  const handleNameConfirm = (name) => {
    setVirusName(name);
    setNameModalVisible(false);
 };

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor={C.purpleMid} />
      <Header isMuted={isMuted} toggleMute={toggleMute} onTabChange={onTabChange} />

      <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Etapa */}
        <View style={s.stepContainer}>
          <Text style={s.stepLabel}>Etapa 1 de 3</Text>
          <View style={s.stepTrack}>
            <View style={[s.stepFill, { width: '33%' }]} />
          </View>
        </View>

        <Text style={s.title}>Crie seu Vírus</Text>

        {/* Preview do vírus */}
        <View style={s.virusCard}>
          <TouchableOpacity style={s.helpBtn}>
            <Ionicons name="help-circle-outline" size={22} color="#bbb" />
          </TouchableOpacity>
          <VirusPreview active={activeComponents} virusName={virusName} />

          {/* Badge do nome — sempre abre o modal para editar */}
          <TouchableOpacity
            style={[s.nameBadge, virusName ? s.nameBadgeActive : {}]}
            onPress={() => setNameModalVisible(true)}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name={virusName ? 'pencil' : 'pencil-plus-outline'}
              size={13}
              color={virusName ? C.purpleBright : '#aaa'}
            />
            <Text style={[s.nameBadgeText, virusName ? s.nameBadgeTextActive : {}]}>
              {virusName ? 'Editar vírus' : 'Dar nome ao vírus'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Componentes */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitleGreen}>Ative os Componentes</Text>
            <TouchableOpacity>
              <Ionicons name="help-circle-outline" size={20} color="#bbb" />
            </TouchableOpacity>
          </View>
          <View style={s.compGrid}>
            {COMPONENTS.map(comp => (
              <ComponentButton
                key={comp.id}
                comp={comp}
                isActive={activeComponents.includes(comp.id)}
                onPress={() => toggleComponent(comp.id)}
              />
            ))}
          </View>
          <View style={s.compCountRow}>
            <View style={[s.compCountDot, { backgroundColor: activeCount > 0 ? C.greenMid : '#ccc' }]} />
            <Text style={s.compCount}>{activeCount}/{totalComponents} Componentes ativos</Text>
          </View>
        </View>

        {/* Atributos */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Atributos do vírus</Text>
            <TouchableOpacity>
              <Ionicons name="help-circle-outline" size={20} color="#bbb" />
            </TouchableOpacity>
          </View>
          <View style={s.attrsCard}>
            {ATTRIBUTES.map(attr => (
              <AttributeBar key={attr.id} attr={attr} value={calcValue(attr, activeComponents)} />
            ))}
          </View>
        </View>

        {/* Avançar — liberado com qualquer componente ativo */}
        <TouchableOpacity
          activeOpacity={canAdvance ? 0.8 : 0.5}
          onPress={handleAdvance}
          style={{ marginBottom: 24 }}
        >
          <LinearGradient
            colors={canAdvance ? [C.purpleLight, C.purpleBright] : ['#ccc', '#bbb']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={s.nextBtn}
          >
            <Text style={s.nextBtnText}>
              {activeCount === totalComponents
                ? 'Vírus completo! Avançar'
                : canAdvance
                  ? `Avançar (${activeCount}/${totalComponents})`
                  : 'Ative ao menos 1 componente'}
            </Text>
            <Ionicons name="arrow-forward" size={18} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>

      </ScrollView>

      <TabBar activeTab={activeTab ?? 'virus'} onTabChange={onTabChange} />

      {/* Modal de nome */}
      <NameVirusModal
        visible={nameModalVisible}
        currentName={virusName}
        onConfirm={handleNameConfirm}
        onCancel={() => setNameModalVisible(false)}
      />
    </View>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },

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

  tabBar:        { flexDirection: 'row', backgroundColor: C.purpleMid, paddingBottom: Platform.OS === 'ios' ? 20 : 8, paddingTop: 10 },
  tabItem:       { flex: 1, alignItems: 'center', gap: 3 },
  tabLabel:      { fontSize: 10.5, color: C.white, fontWeight: '600' },
  tabLabelActive:{ color: C.greenNeon, fontWeight: '800' },

  scroll:        { flex: 1 },
  scrollContent: { padding: 16 },

  stepContainer: { alignItems: 'center', marginBottom: 6 },
  stepLabel:     { fontSize: 13, color: C.greenMid, fontWeight: '700', marginBottom: 8 },
  stepTrack:     { width: '60%', height: 5, backgroundColor: '#ddd', borderRadius: 4, overflow: 'hidden' },
  stepFill:      { height: '100%', backgroundColor: C.greenMid, borderRadius: 4 },

  title: { fontSize: 28, fontWeight: '900', color: C.purpleMid, textAlign: 'center', marginBottom: 14 },

  virusCard:      { backgroundColor: C.cardBg, borderRadius: 20, borderWidth: 1, borderColor: C.cardBorder, borderLeftWidth: 4, borderLeftColor: C.purpleBright, alignItems: 'center', justifyContent: 'center', paddingVertical: 14, paddingBottom: 12, marginBottom: 18, elevation: 6, shadowColor: C.purpleMid, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.2, shadowRadius: 8 },
  helpBtn:        { position: 'absolute', top: 12, right: 12 },
  virusContainer: { alignItems: 'center', flexDirection: 'column' },
  virusOrbit:     { width: 180, height: 180, alignItems: 'center', justifyContent: 'center' },
  virusSpinLayer: { position: 'absolute', width: 180, height: 180, alignItems: 'center', justifyContent: 'center' },
  virusRing:      { position: 'absolute', width: 174, height: 174, borderRadius: 87, borderWidth: 2, borderStyle: 'dashed' },
  virusOuter:     { position: 'absolute', width: 136, height: 136, borderRadius: 68 },
  virusCore:      { position: 'absolute', width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center' },
  virusNameRow:   { marginTop: 10, alignItems: 'center', minHeight: 20 },
  virusEmptyHint: { fontSize: 11, color: '#bbb', fontWeight: '600' },
  virusNameDisplay:{ fontSize: 22, fontWeight: '900', color: C.purpleBright, letterSpacing: 1, maxWidth: 200, textAlign: 'center' },

  // Badge de nome dentro do card
  nameBadge:         { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 6, borderRadius: 20, borderWidth: 1.5, borderColor: '#ddd', borderStyle: 'dashed', paddingHorizontal: 12, paddingVertical: 5, backgroundColor: '#fafafa' },
  nameBadgeActive:   { borderColor: C.purpleBright, borderStyle: 'solid', backgroundColor: '#f3e8ff' },
  nameBadgeText:     { fontSize: 12, color: '#aaa', fontWeight: '700' },
  nameBadgeTextActive:{ color: C.purpleBright },

  section:          { marginBottom: 16 },
  sectionHeader:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle:     { fontSize: 16, fontWeight: '900', color: C.purpleMid },
  sectionTitleGreen:{ fontSize: 16, fontWeight: '900', color: C.greenMid },

  compGrid:     { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: C.cardBg, borderRadius: 16, borderWidth: 1, borderColor: C.cardBorder, borderLeftWidth: 4, borderLeftColor: C.greenMid, padding: 14, paddingBottom: 8, elevation: 6, shadowColor: C.purpleMid, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.2, shadowRadius: 8 },
  compWrapper:  { alignItems: 'center', flex: 1 },
  compBtn:      { width: 54, height: 54, borderRadius: 14, borderWidth: 2, overflow: 'hidden', marginBottom: 6 },
  compGradient: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  compCheck:    { position: 'absolute', top: 3, right: 3, width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  compLabel:    { fontSize: 10, fontWeight: '700', textAlign: 'center', lineHeight: 13 },
  compCountRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 10 },
  compCountDot: { width: 8, height: 8, borderRadius: 4 },
  compCount:    { fontSize: 12, color: C.textMid, fontWeight: '600' },

  attrsCard:    { backgroundColor: C.cardBg, borderRadius: 16, borderWidth: 1, borderColor: C.cardBorder, borderLeftWidth: 4, borderLeftColor: C.purpleLight, padding: 14, elevation: 6, shadowColor: C.purpleMid, shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.2, shadowRadius: 8, gap: 14 },
  attrRow:      { flexDirection: 'row', alignItems: 'center', gap: 12 },
  attrIconBox:  { width: 36, height: 36, borderRadius: 10, backgroundColor: '#f3f0ff', alignItems: 'center', justifyContent: 'center' },
  attrLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  attrLabel:    { fontSize: 13, fontWeight: '700', color: C.textDark },
  attrPct:      { fontSize: 13, fontWeight: '800' },
  attrTrack:    { height: 6, backgroundColor: '#eee', borderRadius: 4, overflow: 'hidden', position: 'relative' },
  attrFill:     { height: '100%', borderRadius: 4 },

  nextBtn:     { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 16, paddingVertical: 16 },
  nextBtnText: { fontSize: 15, fontWeight: '900', color: '#fff' },

  // ─── Modal ───────────────────────────────────────────────────────────────
  modalOverlay:  { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalSheet:    { backgroundColor: '#fff', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingBottom: Platform.OS === 'ios' ? 36 : 24, paddingTop: 12 },
  modalHandle:   { width: 40, height: 4, borderRadius: 2, backgroundColor: '#ddd', alignSelf: 'center', marginBottom: 16 },
  modalIconRow:  { alignItems: 'center', marginBottom: 10 },
  modalIconBg:   { width: 54, height: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  modalTitle:    { fontSize: 20, fontWeight: '900', color: C.purpleDark, textAlign: 'center', marginBottom: 4 },
  modalSubtitle: { fontSize: 13, color: C.textMid, textAlign: 'center', marginBottom: 20, paddingHorizontal: 30 },

  inputWrapper:  { flexDirection: 'row', alignItems: 'center', marginHorizontal: 20, borderRadius: 14, borderWidth: 2, borderColor: C.purpleLight, backgroundColor: '#faf8ff', marginBottom: 6 },
  nameInput:     { flex: 1, fontSize: 16, fontWeight: '700', color: C.textDark, paddingVertical: 13, paddingHorizontal: 10, outlineStyle: 'none' },
  charCounter:   { fontSize: 11, color: '#bbb', textAlign: 'right', marginRight: 24, marginBottom: 16, fontWeight: '600' },

  suggestionsLabel: { fontSize: 12, color: C.textMid, fontWeight: '700', marginLeft: 20, marginBottom: 8 },
  suggestionsScroll:{ marginBottom: 20 },
  suggestionChip:   { borderRadius: 20, borderWidth: 1.5, borderColor: C.purpleLight, paddingHorizontal: 14, paddingVertical: 6, backgroundColor: '#f3e8ff' },
  suggestionChipText:{ fontSize: 12, fontWeight: '800', color: C.purpleMid },

  modalBtns:   { flexDirection: 'row', gap: 10, paddingHorizontal: 20 },
  cancelBtn:   { flex: 1, borderRadius: 14, borderWidth: 1.5, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center', paddingVertical: 14 },
  cancelBtnText:{ fontSize: 14, fontWeight: '700', color: C.textMid },
  confirmBtn:  { borderRadius: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 14 },
  confirmBtnText:{ fontSize: 14, fontWeight: '900', color: '#fff' },

  backBtn: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20, padding: 6, marginRight: 10 },
  muteBtn: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 20, padding: 6, marginRight: 8 },
});