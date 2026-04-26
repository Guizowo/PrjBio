import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated, Easing } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation, onStart }) {
  const titleScale = useRef(new Animated.Value(0.8)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;

  // cada bolinha tem movimento separado em X e Y
  const circles = [
    { x: useRef(new Animated.Value(0)).current, y: useRef(new Animated.Value(0)).current },
    { x: useRef(new Animated.Value(0)).current, y: useRef(new Animated.Value(0)).current },
    { x: useRef(new Animated.Value(0)).current, y: useRef(new Animated.Value(0)).current },
    { x: useRef(new Animated.Value(0)).current, y: useRef(new Animated.Value(0)).current },
  ];

  useEffect(() => {
    // Título
    Animated.parallel([
      Animated.timing(titleOpacity, {
        toValue: 1,
        duration: 1200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(titleScale, {
        toValue: 1,
        duration: 1200,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start();

    // circulo (vai e volta contínuo)
    const animateCircle = (circle, delay = 0) => {
      const moveX = Animated.loop(
        Animated.sequence([
          Animated.timing(circle.x, {
            toValue: 20,
            duration: 1200,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(circle.x, {
            toValue: -20,
            duration: 1200,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ])
      );

      const moveY = Animated.loop(
        Animated.sequence([
          Animated.timing(circle.y, {
            toValue: 15,
            duration: 1000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(circle.y, {
            toValue: -15,
            duration: 1000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ])
      );

      setTimeout(() => {
        moveX.start();
        moveY.start();
      }, delay);
    };

    circles.forEach((circle, index) => {
      animateCircle(circle, index * 200);
    });

    const timer = setTimeout(async () => {
      // Chama onStart antes de navegar — isso desbloqueia o áudio no navegador,
      // pois o setTimeout conta como contexto de interação no web
      await onStart?.();
      navigation.replace('Home');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Bolinhas suaves */}
      {circles.map((circle, index) => (
        <Animated.View
          key={index}
          style={[
            styles.circle,
            styles[`circle${index + 1}`],
            {
              transform: [
                { translateX: circle.x },
                { translateY: circle.y },
              ],
            },
          ]}
        />
      ))}

      {/* Título */}
      <Animated.Text
        style={[styles.title, { opacity: titleOpacity, transform: [{ scale: titleScale }] }]}
      >
        Bio<Text style={styles.titleHighlight}>Quest</Text>
      </Animated.Text>

      <Text style={styles.subtitle}>AVENTURA BIOLÓGICA!</Text>
      <Text style={styles.smallText}>APRENDA BRINCANDO</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6b18be',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 280,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  titleHighlight: {
    color: '#34da79',
  },
  subtitle: {
    fontSize: 22,
    color: 'white',
    fontWeight: '800',
    marginTop: 8,
  },
  smallText: {
    fontSize: 16,
    color: 'white',
    marginTop: 4,
    fontWeight: '600',
  },
  circle: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 50,
  },
  circle1: { width: 80, height: 80, top: 50, left: 30 },
  circle2: { width: 50, height: 50, top: 150, right: 40 },
  circle3: { width: 100, height: 100, bottom: 100, left: 50 },
  circle4: { width: 60, height: 60, bottom: 60, right: 70 },
});