// app/(tabs)/profile.tsx
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { ScrollView, Switch, View } from 'react-native';
import { Avatar, Button, Card, Divider, List, Text } from 'react-native-paper';

export default function ProfilePage() {
  const [userData, setUserData] = useState({
    username: '用户名',
    level: 5,
    points: 1200,
    notificationsEnabled: true,
    remindersEnabled: true,
  });

  const toggleNotifications = () => {
    setUserData((prev) => ({
      ...prev,
      notificationsEnabled: !prev.notificationsEnabled,
    }));
  };

  const toggleReminders = () => {
    setUserData((prev) => ({
      ...prev,
      remindersEnabled: !prev.remindersEnabled,
    }));
  };

  return (
    <View className="flex-1 bg-gray-50 dark:bg-neutral-900">
      {/* 状态栏时间 */}
      <View className="px-4 pt-6">
        <Text className="text-right text-sm text-gray-500 dark:text-gray-400">
          12:30
        </Text>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* 用户信息 */}
        <View className="mt-4 px-4">
          <Card className="rounded-2xl bg-white dark:bg-neutral-800">
            <Card.Content className="p-6">
              <View className="flex-row items-center">
                <Avatar.Icon
                  size={60}
                  icon="account"
                  style={{
                    backgroundColor: '#3b82f6',
                    marginRight: 16,
                  }}
                />
                <View className="flex-1">
                  <Text className="text-xl font-bold text-gray-800 dark:text-white">
                    {userData.username}
                  </Text>
                  <View className="mt-1 flex-row">
                    <Text className="mr-4 text-sm text-gray-600 dark:text-gray-300">
                      等级：{userData.level}
                    </Text>
                    <Text className="text-sm text-gray-600 dark:text-gray-300">
                      积分：{userData.points}
                    </Text>
                  </View>
                </View>
                <Button
                  mode="outlined"
                  compact
                  onPress={() => console.log('编辑资料')}
                >
                  编辑
                </Button>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* 我的收藏 */}
        <View className="mt-6 px-4">
          <Text className="mb-3 text-lg font-bold text-gray-800 dark:text-white">
            我的收藏
          </Text>
          <Card className="rounded-2xl bg-white dark:bg-neutral-800">
            <Card.Content className="p-0">
              <List.Item
                title="知识"
                description="立春知识"
                left={(props) => (
                  <List.Icon {...props} icon="book" color="#4CAF50" />
                )}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('打开知识')}
              />
              <Divider />
              <List.Item
                title="故事"
                description="春分的故事"
                left={(props) => (
                  <List.Icon {...props} icon="book-open" color="#4CAF50" />
                )}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('打开故事')}
              />
            </Card.Content>
          </Card>
        </View>

        {/* 我的成就 */}
        <View className="mt-6 px-4">
          <Text className="mb-3 text-lg font-bold text-gray-800 dark:text-white">
            我的成就
          </Text>
          <View className="flex-row flex-wrap justify-between">
            <Card className="mb-3 w-[32%] rounded-2xl bg-white dark:bg-neutral-800">
              <Card.Content className="items-center p-4">
                <Ionicons name="trophy" size={24} color="#FF9800" />
                <Text className="mt-2 text-center text-sm font-medium text-gray-800 dark:text-white">
                  徽章
                </Text>
                <Text className="text-center text-xs text-gray-600 dark:text-gray-300">
                  新手
                </Text>
              </Card.Content>
            </Card>
            <Card className="mb-3 w-[32%] rounded-2xl bg-white dark:bg-neutral-800">
              <Card.Content className="items-center p-4">
                <Ionicons name="checkmark-circle" size={24} color="#FF9800" />
                <Text className="mt-2 text-center text-sm font-medium text-gray-800 dark:text-white">
                  完成新手任务
                </Text>
                <Text className="text-center text-xs text-gray-600 dark:text-gray-300">
                  已完成
                </Text>
              </Card.Content>
            </Card>
            <Card className="mb-3 w-[32%] rounded-2xl bg-white dark:bg-neutral-800">
              <Card.Content className="items-center p-4">
                <Ionicons name="star" size={24} color="#FF9800" />
                <Text className="mt-2 text-center text-sm font-medium text-gray-800 dark:text-white">
                  累计积分
                </Text>
                <Text className="text-center text-xs text-gray-600 dark:text-gray-300">
                  {userData.points}
                </Text>
              </Card.Content>
            </Card>
          </View>
        </View>

        {/* 消息中心 */}
        <View className="mt-6 px-4">
          <Text className="mb-3 text-lg font-bold text-gray-800 dark:text-white">
            消息中心
          </Text>
          <Card className="rounded-2xl bg-white dark:bg-neutral-800">
            <Card.Content className="p-0">
              <List.Item
                title="系统通知"
                description="新的推送通知"
                left={(props) => (
                  <List.Icon {...props} icon="bell" color="#2196F3" />
                )}
                right={() => (
                  <Switch
                    value={userData.notificationsEnabled}
                    onValueChange={toggleNotifications}
                    trackColor={{ false: '#767577', true: '#81c784' }}
                    thumbColor={
                      userData.notificationsEnabled ? '#2196F3' : '#f4f3f4'
                    }
                  />
                )}
              />
              <Divider />
              <List.Item
                title="提醒"
                description="查看您的提醒事项"
                left={(props) => (
                  <List.Icon {...props} icon="alarm" color="#FF9800" />
                )}
                right={() => (
                  <Switch
                    value={userData.remindersEnabled}
                    onValueChange={toggleReminders}
                    trackColor={{ false: '#767577', true: '#81c784' }}
                    thumbColor={
                      userData.remindersEnabled ? '#FF9800' : '#f4f3f4'
                    }
                  />
                )}
              />
            </Card.Content>
          </Card>
        </View>

        {/* 设置 */}
        <View className="mt-6 px-4">
          <Text className="mb-3 text-lg font-bold text-gray-800 dark:text-white">
            设置
          </Text>
          <Card className="rounded-2xl bg-white dark:bg-neutral-800">
            <Card.Content className="p-0">
              <List.Item
                title="账户设置"
                left={(props) => <List.Icon {...props} icon="cog" />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('账户设置')}
              />
              <Divider />
              <List.Item
                title="安全设置"
                left={(props) => <List.Icon {...props} icon="shield-account" />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('安全设置')}
              />
              <Divider />
              <List.Item
                title="推送偏好"
                left={(props) => <List.Icon {...props} icon="bell" />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('推送偏好')}
              />
            </Card.Content>
          </Card>
        </View>

        {/* 帮助与反馈 */}
        <View className="mt-6 px-4">
          <Text className="mb-3 text-lg font-bold text-gray-800 dark:text-white">
            帮助与反馈
          </Text>
          <Card className="rounded-2xl bg-white dark:bg-neutral-800">
            <Card.Content className="p-0">
              <List.Item
                title="常见问题"
                left={(props) => <List.Icon {...props} icon="help-circle" />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('常见问题')}
              />
              <Divider />
              <List.Item
                title="联系客服"
                left={(props) => <List.Icon {...props} icon="headset" />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('联系客服')}
              />
            </Card.Content>
          </Card>
        </View>

        {/* 应用信息 */}
        <View className="mb-8 mt-6 px-4">
          <Text className="mb-3 text-lg font-bold text-gray-800 dark:text-white">
            应用信息
          </Text>
          <Card className="rounded-2xl bg-white dark:bg-neutral-800">
            <Card.Content className="p-0">
              <List.Item
                title="版本"
                description="1.0.0"
                left={(props) => <List.Icon {...props} icon="information" />}
              />
              <Divider />
              <List.Item
                title="关于我们"
                description="关于应用的介绍"
                left={(props) => (
                  <List.Icon {...props} icon="information-outline" />
                )}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('关于我们')}
              />
              <Divider />
              <List.Item
                title="隐私政策"
                description="查看我们的隐私政策"
                left={(props) => <List.Icon {...props} icon="shield-account" />}
                right={(props) => <List.Icon {...props} icon="chevron-right" />}
                onPress={() => console.log('隐私政策')}
              />
            </Card.Content>
          </Card>
        </View>
      </ScrollView>
    </View>
  );
}
