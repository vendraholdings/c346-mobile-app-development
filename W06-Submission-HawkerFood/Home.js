import React from 'react';
import { StyleSheet, Text, View, Image, SectionList, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { datasource } from './Data.js';

const Home = ({ navigation }) => {
  // re-render the list every time we come back to this screen
  // so that added / edited / deleted items show up
  const isFocused = useIsFocused();

  // renderItem is inside Home so it can use navigation
  const renderItem = ({ item, index, section }) => {
    return (
      <TouchableOpacity
        style={styles.item}
        onPress={() => {
          navigation.navigate('Edit', {
            index: index,
            type: section.title,
            key: item.key,
            price: item.price,
            desc: item.desc,
          });
        }}
      >
        {/* new items added by the user have no photo, so show an icon instead */}
        {item.image ? (
          <Image source={item.image} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={[styles.image, styles.noImage, { backgroundColor: section.colour }]}>
            <MaterialCommunityIcons name={section.icon} size={36} color="#fff" />
          </View>
        )}
        <View style={styles.info}>
          <Text style={styles.name}>{item.key}</Text>
          <Text style={styles.desc}>{item.desc}</Text>
          <Text style={[styles.price, { color: section.colour }]}>{item.price}</Text>
        </View>
        <MaterialCommunityIcons name="pencil" size={18} color="#bbb" style={styles.editIcon} />
      </TouchableOpacity>
    );
  };

  const renderSectionHeader = ({ section }) => (
    <View style={[styles.header, { backgroundColor: section.colour }]}>
      <MaterialCommunityIcons name={section.icon} size={22} color="#fff" />
      <Text style={styles.headerText}>{section.title}</Text>
      <Text style={styles.count}>{section.data.length}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.topBar}>
        <Text style={styles.title}>Hawker Favourites</Text>
        <Text style={styles.subtitle}>Tap a dish to edit or delete it</Text>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('Add')}>
        <MaterialCommunityIcons name="plus" size={20} color="#fff" />
        <Text style={styles.addButtonText}>Add Food</Text>
      </TouchableOpacity>

      <SectionList
        sections={[...datasource]}
        extraData={isFocused}
        keyExtractor={(item, index) => item.key + index}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.list}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF6EE',
  },
  topBar: {
    backgroundColor: '#1F3A5F',
    paddingTop: 55,
    paddingBottom: 18,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 13,
    color: '#C9D6E8',
    marginTop: 4,
    letterSpacing: 1,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#27AE60',
    marginHorizontal: 16,
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  list: {
    padding: 16,
    paddingBottom: 30,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginTop: 12,
    marginBottom: 8,
  },
  headerText: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 8,
  },
  count: {
    color: '#fff',
    fontWeight: 'bold',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 10,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 10,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  image: {
    width: 110,
    height: 95,
  },
  noImage: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  desc: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  price: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 6,
  },
  editIcon: {
    marginRight: 12,
  },
});

export default Home;
