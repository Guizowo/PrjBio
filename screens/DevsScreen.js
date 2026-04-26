import React from 'react';
import {
  View, Text, Image, StyleSheet, TouchableOpacity,
  ScrollView, Linking, Platform, StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { TabBar } from './HomeScreen';

const devs = [
  {
    id: 'guizo',
    nome: 'Guilherme Candido',
    cargo: 'Desenvolvedor Frontend',
    descricao: 'Especialista em React e design de interfaces educacionais',
    email: 'guizo.tavares@gmail.com',
    github: 'https://github.com/GuizoDev',
    githubUser: '@Guizo',
    foto: require('../assets/guizo.png'),
  },
  {
    id: 'livia',
    nome: 'Lívia de Oliveira',
    cargo: 'Desenvolvedora Backend',
    descricao: 'Apaixonada por APIs e banco de dados',
    email: 'liv21.oliveira@gmail.com',
    github: 'https://github.com/Liv288',
    githubUser: 'Liv288',
    foto: require('../assets/livia.png'),
  },
  {
    id: 'maria',
    nome: 'Maria Albuquerque',
    cargo: 'Fullstack Developer',
    descricao: 'Entusiasta em BackEnd e FrontEnd e performance',
    email: 'maria.albur@gmail.com',
    github: 'https://github.com/MariaEduardaDev17',
    githubUser: 'MariaEduardaDev17',
    foto: require('../assets/maria.png'),
  },
  {
    id: 'raul',
    nome: 'Raul Cerqueira',
    cargo: 'Design',
    descricao: 'Especialista em design de interfaces educacionais',
    email: 'rau.cerq@gmail.com',
    github: 'https://github.com/RaulDev',
    githubUser: '@RaulCerq',
    foto: require('../assets/raul.png'),
  },
];

export default function DevsScreen({ activeTab, onTabChange }) {
  const abrirLink = url => {
    Linking.openURL(url).catch(() => {
      alert('Não foi possível abrir o link');
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>Nossa Equipe</Text>

        {devs.map(dev => (
          <View key={dev.id} style={styles.card}>
            {/* Avatar */}
            <View style={styles.avatarCircle}>
              <Image source={dev.foto} style={styles.avatarImage} />
            </View>

            <Text style={styles.nome}>{dev.nome}</Text>
            <Text style={styles.cargo}>{dev.cargo}</Text>
            <Text style={styles.descricao}>{dev.descricao}</Text>

            {/* Email */}
            <View style={styles.infoRow}>
              <Ionicons name="mail-outline" size={20} color="#555" style={styles.infoIcon} />
              <Text style={styles.infoText}>{dev.email}</Text>
            </View>

            {/* GitHub */}
            <View style={styles.infoRow}>
              <Ionicons name="logo-github" size={20} color="#555" style={styles.infoIcon} />
              <TouchableOpacity onPress={() => abrirLink(dev.github)}>
                <Text style={styles.linkText}>{dev.githubUser}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.botaoPerfil}
              onPress={() => abrirLink(dev.github)}
            >
              <Text style={styles.botaoTexto}>Ver Perfil</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={{ height: 16 }} />
      </ScrollView>

      {/* Tab bar compartilhada */}
      <TabBar activeTab={activeTab} onTabChange={onTabChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f3f8',
  },
  content: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 16 : 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    color: '#6b18be',
  },
  card: {
    backgroundColor: 'white',
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#6b18be',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 6,
    shadowColor: '#888',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  nome: {
    fontSize: 20,
    fontWeight: '700',
    color: '#5A189A',
  },
  cargo: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2ECC71',
    marginTop: 4,
  },
  descricao: {
    fontSize: 14,
    color: '#555',
    marginTop: 8,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    width: '100%',
    paddingHorizontal: 10,
  },
  infoIcon: {
    marginRight: 8,
  },
  infoText: {
    fontSize: 15,
    color: '#555',
  },
  linkText: {
    fontSize: 15,
    color: '#9810fa',
    textDecorationLine: 'underline',
  },
  botaoPerfil: {
    marginTop: 20,
    backgroundColor: '#e4ddf8',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  botaoTexto: {
    fontSize: 15,
    color: '#6b18be',
    fontWeight: '600',
  },
});
