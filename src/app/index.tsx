import Exercicio5 from "@/components/Exercicio5";
import Exercicio6 from "@/components/Exercicio6";
import { useState } from "react";
import { Keyboard, Pressable, StyleSheet, Text, View } from "react-native";

const EXERCICIOS = [
    { nome: 'Exercício 5', Componente: Exercicio5 },
    { nome: 'Exercício 6', Componente: Exercicio6 }
];

export default function Index() {
    const [indice, setIndice] = useState<number>(0);
    const { nome, Componente } = EXERCICIOS[indice];

    return (
        <View style={styles.tela}>
            <View style={styles.menu}>
                {EXERCICIOS.map((exercicio, posicao) => (
                    <Pressable
                        key={exercicio.nome}
                        style={[styles.opcao, posicao === indice && styles.ativa]}
                        onPress={() => {
                            Keyboard.dismiss();
                            setIndice(posicao);
                        }}
                    >
                        <Text style={posicao === indice ? styles.textoAtivo : styles.textoOpcao}>
                            {exercicio.nome}
                        </Text>
                    </Pressable>
                ))}
            </View>
            <View style={styles.exercicio}>
                <Componente key={nome} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: '#f8fafc'
    },
    menu: {
        flexDirection: 'row',
        padding: 12
    },
    opcao: {
        borderRadius: 8,
        padding: 12,
        marginRight: 8,
        backgroundColor: '#e2e8f0'
    },
    ativa: {
        backgroundColor: '#1d4ed8'
    },
    textoAtivo: {
        color: '#fff',
        fontWeight: 'bold'
    },
    textoOpcao: {
        color: '#172554'
    },
    exercicio: {
        flex: 1,
        borderTopWidth: 1,
        borderTopColor: '#cbd5e1',
        padding: 16
    }
})
