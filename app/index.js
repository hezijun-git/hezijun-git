import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMemos } from '../src/context/MemoContext';

function formatDate(value) {
  return new Intl.DateTimeFormat('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}

export default function HomeScreen() {
  const router = useRouter();
  const { isReady, memos } = useMemos();

  if (!isReady) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#8d6e63" />
        <Text style={styles.loadingText}>正在读取你的备忘录...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['bottom']} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>安卓备忘录</Text>
          <Text style={styles.heroTitle}>记一记</Text>
          <Text style={styles.heroText}>
            用最简单的方式记下灵感、待办和临时想法。
          </Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => router.push('/edit')}
          >
            <Text style={styles.primaryButtonText}>新建一条备忘录</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>全部内容</Text>
          <Text style={styles.sectionMeta}>{memos.length} 条</Text>
        </View>

        {memos.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>还没有内容</Text>
            <Text style={styles.emptyText}>
              先新建一条备忘录，熟悉一下 Expo App 的基本操作。
            </Text>
          </View>
        ) : (
          memos.map((memo) => (
            <Pressable
              key={memo.id}
              style={styles.memoCard}
              onPress={() => router.push(`/edit?id=${memo.id}`)}
            >
              <Text numberOfLines={1} style={styles.memoTitle}>
                {memo.title}
              </Text>
              <Text numberOfLines={3} style={styles.memoBody}>
                {memo.content}
              </Text>
              <Text style={styles.memoDate}>
                最后更新 {formatDate(memo.updatedAt)}
              </Text>
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fffaf2',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#fffaf2',
  },
  loadingText: {
    fontSize: 16,
    color: '#6b5b4d',
  },
  content: {
    padding: 20,
    paddingBottom: 36,
    gap: 16,
  },
  heroCard: {
    padding: 24,
    borderRadius: 24,
    backgroundColor: '#f3dfc8',
    gap: 10,
  },
  heroEyebrow: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8c5a35',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#2c241d',
  },
  heroText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#5d5147',
  },
  primaryButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#2c241d',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
  },
  primaryButtonText: {
    color: '#fff8ee',
    fontSize: 15,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c241d',
  },
  sectionMeta: {
    fontSize: 14,
    color: '#7a695d',
  },
  emptyCard: {
    padding: 22,
    borderRadius: 22,
    backgroundColor: '#f7f1e8',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c241d',
  },
  emptyText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6e6258',
  },
  memoCard: {
    padding: 18,
    borderRadius: 22,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#efe3d3',
    gap: 10,
  },
  memoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c241d',
  },
  memoBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#5d5147',
  },
  memoDate: {
    fontSize: 13,
    color: '#8a7868',
  },
});
