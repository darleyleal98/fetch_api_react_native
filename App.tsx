import React, { useEffect, useState } from 'react';
import { Text, StatusBar, View, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { getCurrentWeather } from './src/services/api';
import { Root } from './src/utils/WeatherData';
import { WeatherCard } from './src/components/WeatherCard';

const App = () => {
  const [data, setData] = useState<Root>();

  const handlePress = async () => {
    try {
      const response = await getCurrentWeather();
      console.log('Response', response);
      setData(response);
    } catch (e) {
      console.log('Error in handlePress', e);
    }
  };

  return (
    <>
      <View style={styles.container}>
        <Text style={styles.title}
        >
          Weather
        </Text>
        <View>
          {
            data && WeatherCard(data)
          }
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.button}
            onPress={handlePress}
          >
            <Text style={styles.buttonText}>
              Buscar dados
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  title: {
    color: 'white',
    fontSize: 36,
    textAlign: 'center',
    fontWeight: '700',
    alignSelf: 'center',
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 16,
    position: 'absolute',
    bottom: 32,
  },
  button: {
    height: 68,
    backgroundColor: '#1b98ebff',
    borderRadius: 100,
    justifyContent: 'center',
    alignContent: 'center'
  },
  buttonText: {
    color: 'white',
    fontSize: 22,
    textAlign: 'center'
  }
})

export default App;