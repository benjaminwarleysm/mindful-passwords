import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Exercicio5(){
    const [vagas, setVagas] = useState<number>(5);

    function reservarVaga(){
        if(vagas > 0){
            setVagas(vagas - 1);
        }
    }

    return (
        <View>
            <Text style={styles.titulo}>Controle de vagas</Text>
            <Text>Vagas disponíveis: {vagas}</Text>

            <Button
                title="Reservar vaga"
                onPress={reservarVaga}
                disabled={vagas === 0}/>

            {
                vagas === 0 && <Text style={styles.lotada}>Turma lotada</Text>
            }
        </View>
    )
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    lotada: {
        color: 'red',
        fontWeight: 'bold'
    }
})
