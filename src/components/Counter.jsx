import { useState } from "react";
import { Text, Button, View } from "react-native";

export default function Counter() {
    const [counter, setCounter] = useState(0);

    const handlePress = () => setCounter(prevCounter => prevCounter + 1);

    return (
        <View>
            <View>
                <Text>Contaste</Text>
                <Text>{counter}</Text>
                <Text>{counter === 1 ? 'vez' : 'veces'}</Text>
            </View>
            <Button title="Aumentar" onPress={handlePress} />
        </View>
    );
}