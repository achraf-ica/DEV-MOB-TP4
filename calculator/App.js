import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('0');
  const [num2, setNum2] = useState('0');
  const [operation, setOperation] = useState('');
  const [result, setResult] = useState('');

  const calculateResult = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    
    if (isNaN(n1) || isNaN(n2) || !operation) {
      return;
    }

    let res;
    switch (operation) {
      case '+':
        res = n1 + n2;
        break;
      case '-':
        res = n1 - n2;
        break;
      case '*':
        res = n1 * n2;
        break;
      case '/':
        res = n2 !== 0 ? n1 / n2 : 'Erreur';
        break;
      default:
        return;
    }
    setResult(res.toString(2));
    
  };

  const clearAll = () => {
    setNum1('');
    setNum2('');
    setOperation('');
    setResult('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>tp-calculatrice</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Nombre 1"
        value={num1}
        onChangeText={setNum1}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Nombre 2"
        value={num2}
        onChangeText={setNum2}
      />
      
      <View style={styles.operationContainer}>
        <Pressable
          style={[styles.operationButton, operation === '+' && styles.selectedOperation]}
          onPress={() => setOperation('+')}>
          <Text style={styles.operationText}>+</Text>
        </Pressable>
        
        <Pressable
          style={[styles.operationButton, operation === '-' && styles.selectedOperation]}
          onPress={() => setOperation('-')}>
          <Text style={styles.operationText}>-</Text>
        </Pressable>
        
        <Pressable
          style={[styles.operationButton, operation === '*' && styles.selectedOperation]}
          onPress={() => setOperation('*')}>
          <Text style={styles.operationText}>*</Text>
        </Pressable>
        <Pressable
          style={[styles.operationButton, operation === '/' && styles.selectedOperation]}
          onPress={() => setOperation('/')}>
          <Text style={styles.operationText}>/</Text>
        </Pressable>
      </View>
      
      <Pressable style={styles.calculateButton} onPress={calculateResult}>
        <Text style={styles.buttonText}>Calculer</Text>
      </Pressable>
      
      {result !== '' && (
        <Text style={styles.result}>Résultat: {result}</Text>
      )}
      
      <Pressable style={styles.clearButton} onPress={clearAll}>
        <Text style={styles.buttonText}>Clear</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  input: {
    width: '80%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 18,
  },
  operationContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 15,
  },
  operationButton: {
    width: 60,
    height: 60,
    backgroundColor: '#e0e0e0',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedOperation: {
    backgroundColor: '#4CAF50',
  },
  operationText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  calculateButton: {
    width: '80%',
    height: 50,
    backgroundColor: '#2196F3',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  clearButton: {
    width: '80%',
    height: 50,
    backgroundColor: '#f44336',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  result: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
});