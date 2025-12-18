// src/templates/home-page/solar-term-modal.tsx
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import type React from 'react';
import { Image, ScrollView, useColorScheme, View } from 'react-native';
import { Button, Card, Modal, Portal, Text } from 'react-native-paper';

interface SolarTermDetails {
  period: string;
  meaning: string;
  customs: string[];
  healthTips: string[];
  agriculture: string;
}

interface SolarTerm {
  name: string;
  date: string;
  weather: string;
  temperature: string;
  description: string;
  image: string;
  details: SolarTermDetails;
}

interface SolarTermModalProps {
  visible: boolean;
  onDismiss: () => void;
  solarTerm: SolarTerm;
}

export const SolarTermModal: React.FC<SolarTermModalProps> = ({
  visible,
  onDismiss,
  solarTerm,
}) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const goToDetail = () => {
    onDismiss();
    router.push('/(tabs)/home/detail');
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
        theme={{
          colors: {
            backdrop: 'rgba(0, 0, 0, 0.75)', // 设置背景颜色和透明度
          },
        }}
        contentContainerStyle={{
          borderRadius: 20,
          backgroundColor: isDark ? '#1f2937' : '#fff',
          padding: 0,
          overflow: 'hidden',
          maxHeight: '60%',
          maxWidth: '80%',
          width: '80%',
        }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ maxHeight: '100%' }}
        >
          {/* 头部图片 */}
          <Image
            source={{ uri: solarTerm.image }}
            style={{
              width: '100%',
              height: 200,
            }}
            resizeMode="cover"
          />

          {/* 内容区域 */}
          <View style={{ padding: 20 }}>
            {/* 标题区域 */}
            <View style={{ marginBottom: 20 }}>
              <Text
                variant="headlineMedium"
                style={{
                  fontWeight: 'bold',
                  color: isDark ? 'white' : '#1f2937',
                  marginBottom: 5,
                }}
              >
                {solarTerm.name}
              </Text>
              <Text
                variant="bodyMedium"
                style={{
                  color: isDark ? '#9ca3af' : '#6b7280',
                }}
              >
                {solarTerm.date} · {solarTerm.weather} · {solarTerm.temperature}
              </Text>
            </View>

            {/* 描述 */}
            <Card
              style={{
                marginBottom: 20,
                backgroundColor: isDark ? '#374151' : '#f3f4f6',
              }}
            >
              <Card.Content>
                <Text
                  style={{
                    color: isDark ? 'white' : '#1f2937',
                    lineHeight: 20,
                  }}
                >
                  {solarTerm.description}
                </Text>
              </Card.Content>
            </Card>

            {/* 基本信息 */}
            <Card
              style={{
                marginBottom: 20,
                backgroundColor: isDark ? '#374151' : '#f3f4f6',
              }}
            >
              <Card.Content>
                <Text
                  variant="titleMedium"
                  style={{
                    fontWeight: 'bold',
                    marginBottom: 10,
                    color: isDark ? 'white' : '#1f2937',
                  }}
                >
                  基本信息
                </Text>
                <View style={{ flexDirection: 'row', marginBottom: 8 }}>
                  <Text
                    style={{
                      color: isDark ? '#9ca3af' : '#6b7280',
                      width: 80,
                    }}
                  >
                    时间：
                  </Text>
                  <Text
                    style={{
                      color: isDark ? 'white' : '#1f2937',
                      flex: 1,
                    }}
                  >
                    {solarTerm.details.period}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', marginBottom: 8 }}>
                  <Text
                    style={{
                      color: isDark ? '#9ca3af' : '#6b7280',
                      width: 80,
                    }}
                  >
                    含义：
                  </Text>
                  <Text
                    style={{
                      color: isDark ? 'white' : '#1f2937',
                      flex: 1,
                    }}
                  >
                    {solarTerm.details.meaning}
                  </Text>
                </View>
                <View style={{ flexDirection: 'row' }}>
                  <Text
                    style={{
                      color: isDark ? '#9ca3af' : '#6b7280',
                      width: 80,
                    }}
                  >
                    农事：
                  </Text>
                  <Text
                    style={{
                      color: isDark ? 'white' : '#1f2937',
                      flex: 1,
                    }}
                  >
                    {solarTerm.details.agriculture}
                  </Text>
                </View>
              </Card.Content>
            </Card>

            {/* 传统习俗 */}
            <Card
              style={{
                marginBottom: 20,
                backgroundColor: isDark ? '#374151' : '#f3f4f6',
              }}
            >
              <Card.Content>
                <Text
                  variant="titleMedium"
                  style={{
                    fontWeight: 'bold',
                    marginBottom: 10,
                    color: isDark ? 'white' : '#1f2937',
                  }}
                >
                  传统习俗
                </Text>
                {solarTerm.details.customs.map((custom, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginBottom: 8,
                    }}
                  >
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color="#10b981"
                      style={{ marginRight: 8 }}
                    />
                    <Text
                      style={{
                        color: isDark ? 'white' : '#1f2937',
                      }}
                    >
                      {custom}
                    </Text>
                  </View>
                ))}
              </Card.Content>
            </Card>

            {/* 养生建议 */}
            <Card
              style={{
                backgroundColor: isDark ? '#374151' : '#f3f4f6',
              }}
            >
              <Card.Content>
                <Text
                  variant="titleMedium"
                  style={{
                    fontWeight: 'bold',
                    marginBottom: 10,
                    color: isDark ? 'white' : '#1f2937',
                  }}
                >
                  养生建议
                </Text>
                {solarTerm.details.healthTips.map((tip, index) => (
                  <View
                    key={index}
                    style={{
                      flexDirection: 'row',
                      marginBottom: 8,
                    }}
                  >
                    <Text
                      style={{
                        color: '#10b981',
                        marginRight: 8,
                      }}
                    >
                      •
                    </Text>
                    <Text
                      style={{
                        color: isDark ? 'white' : '#1f2937',
                        flex: 1,
                      }}
                    >
                      {tip}
                    </Text>
                  </View>
                ))}
              </Card.Content>
            </Card>
          </View>

          {/* 底部按钮 */}
          <View
            style={{
              padding: 20,
              borderTopWidth: 1,
              borderTopColor: isDark ? '#374151' : '#e5e7eb',
            }}
          >
            <Button
              className="text-green-800"
              mode="contained"
              onPress={goToDetail}
              style={{
                borderRadius: 12,
                backgroundColor: '#10b981',
              }}
              contentStyle={{ height: 48 }}
              labelStyle={{
                fontSize: 16,
                fontWeight: '600',
              }}
            >
              查看详情
            </Button>
          </View>
        </ScrollView>
      </Modal>
    </Portal>
  );
};
