import { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'expenses-v1';
const CATEGORIES = ['Food', 'Travel', 'Bills', 'Other'];

function Chip({ label, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipOn]}>
      <Text style={[styles.chipText, active && styles.chipTextOn]}>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  // Load saved expenses once when the app opens
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setExpenses(JSON.parse(saved));
      } catch (e) {}
      setLoaded(true);
    })();
  }, []);

  // Save every time the list changes
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(expenses)).catch(() => {});
  }, [expenses, loaded]);

  function addExpense() {
    const name = title.trim();
    const value = parseFloat(amount);
    if (!name) return setError('Enter what you spent on.');
    if (isNaN(value) || value <= 0) return setError('Enter an amount greater than 0.');
    setExpenses(list => [
      { id: Date.now().toString(), title: name, amount: value, category, date: new Date().toLocaleDateString() },
      ...list,
    ]);
    setTitle('');
    setAmount('');
    setError('');
  }

  const deleteExpense = id => setExpenses(list => list.filter(e => e.id !== id));
  const shown = filter === 'All' ? expenses : expenses.filter(e => e.category === filter);
  const total = shown.reduce((sum, e) => sum + e.amount, 0);

  const header = (
    <View>
      <Text style={styles.title}>Expense Tracker</Text>
      <View style={styles.totalBox}>
        <Text style={styles.totalLabel}>{filter === 'All' ? 'Total spent' : `Total: ${filter}`}</Text>
        <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
      </View>

      <TextInput style={styles.input} placeholder="What did you spend on?" value={title}
        onChangeText={t => { setTitle(t); setError(''); }} />
      <TextInput style={styles.input} placeholder="Amount (₹)" keyboardType="numeric" value={amount}
        onChangeText={t => { setAmount(t); setError(''); }} />
      <View style={styles.row}>
        {CATEGORIES.map(c => <Chip key={c} label={c} active={category === c} onPress={() => setCategory(c)} />)}
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable style={styles.addButton} onPress={addExpense}>
        <Text style={styles.addText}>Add expense</Text>
      </Pressable>

      <Text style={styles.section}>Filter</Text>
      <View style={styles.row}>
        {['All', ...CATEGORIES].map(c => <Chip key={c} label={c} active={filter === c} onPress={() => setFilter(c)} />)}
      </View>
    </View>
  );

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={{ padding: 20, paddingTop: 60, paddingBottom: 60 }}
      data={shown}
      keyExtractor={e => e.id}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={styles.empty}>No expenses yet. Add your first one.</Text>}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardMeta}>{item.category} · {item.date}</Text>
          </View>
          <Text style={styles.cardAmount}>₹{item.amount.toFixed(2)}</Text>
          <Pressable onPress={() => deleteExpense(item.id)}>
            <Text style={styles.delete}>Delete</Text>
          </Pressable>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 16 },
  totalBox: { backgroundColor: '#1f5fbf', borderRadius: 12, padding: 18, marginBottom: 16 },
  totalLabel: { color: '#dbe6f7' },
  totalValue: { color: '#fff', fontSize: 30, fontWeight: 'bold', marginTop: 4 },
  input: { borderWidth: 1, borderColor: '#bbc', borderRadius: 8, padding: 12, fontSize: 16, marginBottom: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, backgroundColor: '#e8edf5' },
  chipOn: { backgroundColor: '#1f5fbf' },
  chipText: { color: '#1f2a3a', fontWeight: '600' },
  chipTextOn: { color: '#fff' },
  error: { color: '#c0392b', marginBottom: 8 },
  addButton: { backgroundColor: '#1f5fbf', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 20 },
  addText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  section: { fontWeight: '700', marginBottom: 8 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, marginBottom: 10, borderRadius: 10, backgroundColor: '#f2f4f8' },
  cardTitle: { fontSize: 16, color: '#111' },
  cardMeta: { color: '#667', marginTop: 3 },
  cardAmount: { fontWeight: '700' },
  delete: { color: '#c0392b', fontWeight: '600' },
  empty: { textAlign: 'center', color: '#667', marginTop: 30 },
});