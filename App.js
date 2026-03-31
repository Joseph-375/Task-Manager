import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [taskList, setTaskList] = useState([]);

  // Add Task
  const addTask = () => {
    if (task.trim() === '') return;

    setTaskList([...taskList, { id: Date.now().toString(), text: task, completed: false }]);
    setTask('');
  };

  // Delete Task
  const deleteTask = (id) => {
    setTaskList(taskList.filter(item => item.id !== id));
  };

  // Toggle Complete
  const toggleTask = (id) => {
    setTaskList(
      taskList.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task Manager</Text>

      <TextInput
        placeholder="Enter task..."
        value={task}
        onChangeText={setTask}
        style={styles.input}
      />

      <Button title="Add Task" onPress={addTask} />

      <FlatList
        data={taskList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <TouchableOpacity onPress={() => toggleTask(item.id)}>
              <Text style={[styles.taskText, item.completed && styles.completed]}>
                {item.text}
              </Text>
            </TouchableOpacity>

            <Button title="Delete" onPress={() => deleteTask(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  taskText: {
    fontSize: 18
  },
  completed: {
    textDecorationLine: 'line-through',
    color: 'gray'
  }
});