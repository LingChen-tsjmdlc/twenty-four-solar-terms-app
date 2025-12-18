// types/react-native-markdown-editor.d.ts
declare module 'react-native-markdown-editor' {
  import type { ComponentType } from 'react';
  import type { TextInputProps } from 'react-native';

  interface MarkdownEditorProps extends TextInputProps {
    value: string;
    onChange?: (text: string) => void;
  }

  const MarkdownEditor: ComponentType<MarkdownEditorProps>;
  export default MarkdownEditor;
}
