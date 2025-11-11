import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Task from './components/Task.js';

export default function App() {
  return (

    // Main App Container
    <View style={styles.container}>

      {/* Today's Tasks */}
      <View style={styles.tasksWrapper}>
        <Text style = {styles.sectionTitle}>Today's Tasks</Text>

        {/* Holding all of our task items. */}
        <View style={styles.items}>
          <Task text={'Task 1'} />
          <Task text={'Task 2'} />
        </View>

      </View>

    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EAED',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  tasksWrapper: {
    paddingTop: 80,
    paddingHorizontal: 20,   
  },
  sectionTitle: {
    fontSize: 24, 
    fontWeight: 'bold',
  },
  items: {
    marginTop: 30,
  },
});
