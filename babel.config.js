module.exports = (api) => {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'nativewind/babel',

      [
        '@tamagui/babel-plugin',
        {
          components: ['tamagui'],
          config: './tamagui.config.ts',
          logTimings: true,
          disableExtraction: process.env.NODE_ENV === 'development',
        },
      ],

      // ✅ 确保添加这一行，并且放在 plugins 数组的最后！
      'react-native-reanimated/plugin',

      [
        'module-resolver',
        {
          alias: {
            '@': './src',
          },
        },
      ],

      require.resolve('expo-router/babel'),
    ],
    env: {
      production: {
        // 生产环境下你也可以保留其它插件，但 reanimated plugin 已经不需要重复加了
        // 因为它已经在主 plugins 数组中，并且 expo 默认处理好了
        plugins: ['react-native-paper/babel'],
      },
    },
  };
};
