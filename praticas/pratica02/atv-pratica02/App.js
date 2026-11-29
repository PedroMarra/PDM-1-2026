import React from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      
      {/* 1. Cabeçalho */}
      <Text style={styles.title}>Minhas Tarefas</Text>

      {/* 2. Área de Inserção */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Adicione uma nova tarefa..."
        />
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* 3. Lista de Tarefas (Fixas/Hardcoded) */}
      <View style={styles.taskCard}>
        <Text style={styles.taskText}>
          Comprar pão, leite e ovos no mercado da esquina para o café da manhã.
        </Text>
        <TouchableOpacity>
          <Text style={styles.deleteText}>X</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.taskCard}>
        <Text style={styles.taskText}>
          Terminar a Prática 02 de PDM, testar no Expo Go e fazer o commit no GitHub.
        </Text>
        <TouchableOpacity>
          <Text style={styles.deleteText}>X</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24, 
    paddingTop: 60, 
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold', 
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row', 
    alignItems: 'center',
    marginBottom: 32,
  },
  input: {
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginRight: 12,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#007AFF', 
    width: 50,
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  taskCard: {
    flexDirection: 'row', 
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between', 
    borderWidth: 1,
    borderColor: '#eee',
  },
  taskText: {
    flex: 1, 
    fontSize: 16,
    marginRight: 12,
  },
  deleteText: {
    color: '#FF3B30', 
    fontWeight: 'bold',
    fontSize: 18,
  }
});