import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Picker } from '@react-native-picker/picker';
import { datasource } from './Data.js';

const Add = ({ navigation }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [desc, setDesc] = useState('');
  const [type, setType] = useState('Rice & Noodles');

  const addFood = () => {
    // make sure the user typed a name first
    if (name.trim() === '') {
      Alert.alert('Missing name', 'Please enter the name of the food.');
      return;
    }

    let item = { key: name.trim(), price: price.trim(), desc: desc.trim() };

    // find which section to add to based on the picker
    let indexnum = 0;
    if (type === 'Snacks & Sides') {
      indexnum = 1;
    } else if (type === 'Desserts') {
      indexnum = 2;
    }
    datasource[indexnum].data.push(item);
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>{'< Back'}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Add Food</Text>
        <View style={styles.spacer} />
      </View>

      <ScrollView contentContainerStyle={styles.form}>
        <Text style={styles.label}>Name:</Text>
        <TextInput style={styles.input} placeholder="e.g. Mee Goreng" onChangeText={(text) => setName(text)} />

        <Text style={styles.label}>Price:</Text>
        <TextInput style={styles.input} placeholder="e.g. $4.00" onChangeText={(text) => setPrice(text)} />

        <Text style={styles.label}>Description:</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          placeholder="Short description of the dish"
          multiline={true}
          onChangeText={(text) => setDesc(text)}
        />

        <Text style={styles.label}>Category:</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={type} onValueChange={(value) => setType(value)}>
            <Picker.Item label="Rice & Noodles" value="Rice & Noodles" />
            <Picker.Item label="Snacks & Sides" value="Snacks & Sides" />
            <Picker.Item label="Desserts" value="Desserts" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={addFood}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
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
  pickerBox: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D5D8DC',
    borderRadius: 8,
    overflow: 'hidden',
  },
  submitButton: {
    backgroundColor: '#27AE60',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 28,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Add;
