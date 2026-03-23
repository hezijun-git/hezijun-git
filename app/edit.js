import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMemos } from '../src/context/MemoContext';

export default function EditScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { getMemoById, addMemo, updateMemo, deleteMemo } = useMemos();

  const currentMemo = useMemo(() => {
    if (!id || Array.isArray(id)) {
      return null;
    }

    return getMemoById(id);
  }, [getMemoById, id]);

  const [content, setContent] = useState(currentMemo?.content ?? '');

  useEffect(() => {
    setContent(currentMemo?.content ?? '');
  }, [currentMemo]);

  const isEditing = Boolean(currentMemo);

  const handleSave = async () => {
    const trimmed = content.trim();

    if (!trimmed) {
      Alert.alert('内容为空', '请先写一点内容再保存。');
      return;
    }

    if (isEditing) {
      await updateMemo(currentMemo.id, trimmed);
    } else {
      await addMemo(trimmed);
    }

    router.back();
  };

  const handleDelete = () => {
    if (!currentMemo) {
      router.back();
      return;
    }

    Alert.alert('删除备忘录', '删除后将无法恢复，确定继续吗？', [
      {
        text: '取消',
        style: 'cancel',
      },
      {
        text: '删除',
        style: 'destructive',
        onPress: async () => {
          await deleteMemo(currentMemo.id);
          router.replace('/');
        },
      },
    ]);
  };

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <Stack.Screen options={{ title: isEditing ? '编辑备忘录' : '新建备忘录' }} />

      <View style={styles.content}>
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>
            {isEditing ? '继续完善这条内容' : '想到什么就先记下来'}
          </Text>
          <Text style={styles.tipText}>
            第一行会自动作为标题显示，下面的内容会作为正文摘要。
          </Text>
        </View>

        <TextInput
          multiline
          autoFocus
          placeholder="比如：\n明天要买牛奶\n下周把登录页交互再整理一下..."
          placeholderTextColor="#a18f80"
          style={styles.input}
          textAlignVertical="top"
          value={content}
          onChangeText={setContent}
        />

        <View style={styles.actions}>
          <Pressable style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>保存</Text>
          </Pressable>

          <Pressable style={styles.secondaryButton} onPress={() => router.back()}>
            <Text style={styles.secondaryButtonText}>返回</Text>
          </Pressable>

          {isEditing ? (
            <Pressable style={styles.deleteButton} onPress={handleDelete}>
              <Text style={styles.deleteButtonText}>删除</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fffaf2',
  },
  content: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  tipCard: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: '#f7f1e8',
    gap: 6,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c241d',
  },
  tipText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#6f6055',
  },
  input: {
    flex: 1,
    padding: 18,
    borderRadius: 24,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#efe3d3',
    fontSize: 17,
    lineHeight: 26,
    color: '#2c241d',
  },
  actions: {
    gap: 12,
  },
  saveButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    paddingVertical: 14,
    backgroundColor: '#2c241d',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff8ee',
  },
  secondaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    paddingVertical: 14,
    backgroundColor: '#eadfce',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4c3d31',
  },
  deleteButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    paddingVertical: 14,
    backgroundColor: '#ffe0da',
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#9a3e2e',
  },
});
