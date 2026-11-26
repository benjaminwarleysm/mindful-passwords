import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Exercicio6(){
    const [senha, setSenha] = useState<string>('');
    const [confirmacao, setConfirmacao] = useState<string>('');

    return (
        <View>
            <Text style={styles.titulo}>Confirmação de senha</Text>

            <Text>Senha</Text>
            <TextInput
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={true}
                style={styles.campo}/>

            <Text>Confirme a senha</Text>
            <TextInput
                value={confirmacao}
                onChangeText={setConfirmacao}
                secureTextEntry={true}
                style={styles.campo}/>

            {
                confirmacao !== '' && senha === confirmacao && <Text>As senhas coincidem</Text>
            }

            {
                confirmacao !== '' && senha !== confirmacao && <Text>As senhas são diferentes</Text>
            }
        </View>
    )
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    campo: {
        borderWidth: 2,
        borderColor: '#045220',
        borderRadius: 5
    }
})
