import { useState } from "react";
import { Text, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function Counter() {
    const [number, setNumber] = useState(0);

    const handlePress = () => setNumber(prevNumber => prevNumber + 1);

    return (
        <TouchableOpacity style={styles.counter} onPress={handlePress}>
            <Text style={styles.text}>Contaste</Text>
            <Text style={styles.number}>{number}</Text>
            <Text style={styles.text}>{number === 1 ? 'vez' : 'veces'}</Text>
        </TouchableOpacity>
    );
}