import { Text, View } from 'react-native';
import { Button } from 'tamagui';

const Welcome = () => (
  <View className="flex-1 items-center justify-center">
    <Text className="text-lg text-red-500">
      Open up App/ to start working on your app!
    </Text>
    <Button color="orange" size="$8">
      Lorem ipsum
    </Button>
  </View>
);

export { Welcome };
