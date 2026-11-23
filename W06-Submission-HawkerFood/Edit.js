import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { datasource } from './Data.js';

const Edit = ({ navigation, route }) => {
  // fill the inputs with the values passed from Home
  const [name, setName] = useState(route.params.key);
  const [price, setPrice] = useState(route.params.price);
  const [desc, setDesc] = useState(route.params.desc);

  // work out which section this item is in, using the type passed from Home
  let indexnum = 0;
  if (route.params.type === 'Snacks & Sides') {
    indexnum = 1;
  } else if (route.params.type === 'Desserts') {
    indexnum = 2;
  }

  const saveFood = () => {
    if (name.trim() === '') {
      Alert.alert('Missing name', 'The food name cannot be empty.');
      return;
    }
    // keep the old photo (if any) and replace the text fields
    let oldItem = datasource[indexnum].data[route.params.index];
    datasource[indexnum].data[route.params.index] = {
      ...oldItem,
      key: name.trim(),
      price: price.trim(),
      desc: desc.trim(),
    };
    navigation.navigate('Home');
  };

  const deleteFood = () => {
    // confirm with the user before deleting
    Alert.alert('Are you sure?', 'Delete ' + route.params.key + ' from the list?', [
      {
        text: 'Yes',
        onPress: () => {
          datasource[indexnum].data.splice(route.params.index, 1);
          navigation.navigate('Home');
        },
      },
      { text: 'No' },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>{'< Back'}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Edit Food</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.form}>
        <Text style={styles.category}>Category: {route.params.type}</Text>

        <Text style={styles.label}>Name:</Text>
        <TextInput style={styles.input} value={name} onChangeText={(text) => setName(text)} />

        <Text style={styles.label}>Price:</Text>
        <TextInput style={styles.input} value={price} onChangeText={(text) => setPrice(text)} />

        <Text style={styles.label}>Description:</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          value={desc}
          multiline={true}
          onChangeText={(text) => setDesc(text)}
        />

        {/* Save and Delete buttons side by side */}
        <View style={styles.buttonRow}>
          <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={saveFood}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={deleteFood}>
            <Text style={styles.buttonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF6EE',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1F3A5F',
    paddingTop: 55,
    paddingBottom: 18,
    paddingHorizontal: 16,
  },
  back: {
    color: '#C9D6E8',
    fontSize: 15,
    width: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  spacer: {
    width: 60,
  },
  form: {
    padding: 20,
  },
  category: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8EEF5',
    color: '#1F3A5F',
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1F3A5F',
    marginTop: 14,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D5D8DC',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  multiline: {
    height: 80,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 28,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#2E86C1',
    marginRight: 8,
  },
  deleteButton: {
    backgroundColor: '#C0392B',
    marginLeft: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Edit;
