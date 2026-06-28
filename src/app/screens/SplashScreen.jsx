import { useEffect } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';

const SplashScreen = ({}) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            router.replace('/home')
        }, 5000); 

        return () => clearTimeout(timer); 
    }, []);

    return (
        <View style={styles.container}>
            <Image 
                source={require('../../../assets/red_panda_logo.png')} 
                style={styles.backgroundImage} 
                resizeMode='cover'
            />
            <Text style={styles.appName}>Bambu</Text>
            <ActivityIndicator size={50} color="#D9572C" style={styles.loader} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000", 
    },
    backgroundImage: {
        height: 200,
        width: 200,
        marginBottom: 20,
    },
    appName: {
        fontSize: 48,
        fontWeight: "bold",
        color: "white",
        textAlign: "center",
        marginBottom: 20,
    },
    loader: {
        marginTop: 20,
    },
});

export default SplashScreen;
