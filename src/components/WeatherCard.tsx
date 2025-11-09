import { View, Text, StyleSheet, Image } from "react-native";
import { Root } from "../utils/WeatherData";

export const WeatherCard = (data: Root) => {
    return (
        <>
            <View style={styles.card}>
                <Image
                    source={{ uri: `https:${data.current.condition.icon}` }}
                    style={{ width: 64, height: 64 }}
                >
                </Image>
                <Text style={styles.cityName}>{data.location.name}</Text>
                <Text style={styles.text}>{data.current.temp_c} °C</Text>
                <Text style={styles.text}>{data.current.condition.text}</Text>
            </View>
        </>
    )
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#1E213A',
        borderRadius: 16,
        padding: 16,
        margin: 16,
    },
    cityName: {
        fontSize: 28,
        color: 'white',
        fontWeight: '700',
        paddingBottom: 8,
    },
    text: {
        fontSize: 18,
        color: 'white',
    }
});

