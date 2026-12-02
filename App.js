
import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [savedText, setSavedText] = useState('Chưa lưu nội dung');

  const handleSave = () => {
    if (inputText.trim() !== '') {
      setSavedText('Nội dung đã lưu: ' + inputText.trim());
    }
  };

  const handleClear = () => {
    setInputText('');
    setSavedText('Chưa lưu nội dung');
  };

  return (
    <View style={{ padding: 100, marginTop: 200 }}>

      <TextInput
        placeholder="Nhập nội dung"
        value={inputText}
        onChangeText={setInputText}
      />

      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button title="Lưu" onPress={handleSave} />
        <Button title="Xóa" onPress={handleClear} />
      </View>

      <Text>{savedText}</Text>
    </View>
  );
}
