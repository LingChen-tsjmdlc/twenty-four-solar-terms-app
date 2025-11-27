// src/templates/Welcome.tsx
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Button as PaperButton, Surface, Text } from 'react-native-paper';

export function Welcome() {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(0.8));
  const [isAutoJumping, setIsAutoJumping] = useState(false);

  const handleEnterApp = () => {
    if (!isAutoJumping) {
      setIsAutoJumping(true);
      router.replace('/(tabs)/home');
    }
  };

  useEffect(() => {
    // 开屏动画
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // 3秒后自动跳转到主应用
    const timer = setTimeout(() => {
      handleEnterApp();
    }, 3000);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#F0FDF4', // emerald-50
    },
    content: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 32,
    },
    logoSection: {
      marginBottom: 32,
      alignItems: 'center',
    },
    logoContainer: {
      width: 128,
      height: 128,
      borderRadius: 64,
      backgroundColor: '#FFFFFF',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 16,
      borderWidth: 4,
      borderColor: '#A7F3D0', // emerald-200
    },
    logoEmoji: {
      fontSize: 56,
    },
    mainTitle: {
      fontSize: 36,
      fontWeight: 'bold',
      color: '#065F46', // emerald-800
      letterSpacing: 2,
    },
    subTitle: {
      marginTop: 8,
      fontSize: 18,
      color: '#059669', // emerald-600
      fontWeight: '300',
    },
    decorationSection: {
      marginBottom: 48,
      alignItems: 'center',
    },
    dotContainer: {
      flexDirection: 'row',
      marginBottom: 16,
    },
    dot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginHorizontal: 6,
    },
    dot1: {
      backgroundColor: '#34D399', // emerald-400
    },
    dot2: {
      backgroundColor: '#4ADE80', // green-400
    },
    dot3: {
      backgroundColor: '#2DD4BF', // teal-400
    },
    slogan: {
      fontSize: 16,
      color: '#047857', // emerald-700
      textAlign: 'center',
      lineHeight: 24,
    },
    buttonContainer: {
      width: '100%',
      maxWidth: 280,
    },
    card: {
      borderRadius: 16,
      backgroundColor: '#FFFFFF',
      padding: 24,
      borderWidth: 1,
      borderColor: '#A7F3D0', // emerald-100
    },
    cardText: {
      fontSize: 18,
      color: '#065F46', // emerald-800
      textAlign: 'center',
      marginBottom: 16,
      fontWeight: '500',
    },
    paperButton: {
      borderRadius: 12,
      backgroundColor: '#10B981', // emerald-500
    },
    buttonContent: {
      height: 48,
    },
    buttonLabel: {
      fontSize: 16,
      fontWeight: '600',
    },
    countdownText: {
      fontSize: 14,
      color: '#6B7280', // gray-500
      textAlign: 'center',
      marginTop: 12,
    },
    bottomDecoration: {
      position: 'absolute',
      bottom: 40,
      alignItems: 'center',
    },
    bottomText: {
      fontSize: 14,
      color: '#6EE7B7', // emerald-300
    },
  });

  return (
    <Surface style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Logo 区域 */}
        <View style={styles.logoSection}>
          <Surface style={styles.logoContainer} elevation={4}>
            <Text style={styles.logoEmoji}>🌿</Text>
          </Surface>
          <Text style={styles.mainTitle}>二十四节气</Text>
          <Text style={styles.subTitle}>Traditional Solar Terms</Text>
        </View>

        {/* 装饰性元素 */}
        <View style={styles.decorationSection}>
          <View style={styles.dotContainer}>
            <View style={[styles.dot, styles.dot1]} />
            <View style={[styles.dot, styles.dot2]} />
            <View style={[styles.dot, styles.dot3]} />
          </View>
          <Text style={styles.slogan}>传承千年智慧 · 感知自然节律</Text>
        </View>

        {/* 进入按钮 */}
        <Animated.View style={[{ opacity: fadeAnim }, styles.buttonContainer]}>
          <Surface style={styles.card} elevation={2}>
            <Text style={styles.cardText}>探索二十四节气的奥秘</Text>

            {/* 使用 Paper Button */}
            <PaperButton
              mode="contained"
              onPress={handleEnterApp}
              style={styles.paperButton}
              contentStyle={styles.buttonContent}
              labelStyle={styles.buttonLabel}
              disabled={isAutoJumping}
            >
              {isAutoJumping ? '跳转中...' : '开启旅程'}
            </PaperButton>
          </Surface>
        </Animated.View>

        {/* 底部装饰 */}
        <View style={styles.bottomDecoration}>
          <Text style={styles.bottomText}>感受四季变迁 · 品味传统文化</Text>
        </View>
      </Animated.View>
    </Surface>
  );
}
