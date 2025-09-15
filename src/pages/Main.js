import React, {useState, useEffect} from 'react'
import { View, Text, TouchableOpacity, StyleSheet, TextInput, ScrollView } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, FontsSizes, Spacing } from '../styles';
import CardAula from '../components/CardAula';
import useStorage from '../hooks/useStorage';
import axios from 'axios';
import RAfalho from '../components/RAfalho';

export default function Main(){
	const { getItem, saveItem, removeItem } = useStorage()
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true)
	const [RA, setRA] = useState("0")
	const [newRA, setNewRA] = useState()

	useEffect( () => {
		async function set(){
			// var ra = await removeItem('@RA')
			var ra = await getItem('@RA')
			// console.log("ra: ", ra)
			if (Array.isArray(ra) && ra.length === 0) {
				console.log(RA)
			} else{
				setRA(ra)
			}
		}
		set()
		// console.log("r: ",RA)
		axios.get("https://senaiweb.fieb.org.br/MinhaAula/api/aulas?ra="+RA)
		.then(
			(response) => {
				// console.log(response.data)
				if (Array.isArray(response.data) && response.data.length === 0) {
					// console.log(RA)
					setLoading(true);  // Mostra a mensagem se não houver dados (array vazio)
				} else {
					setLoading(false); // Esconde o loading quando houver dados
					setData(response.data); // Atualiza o estado com os dados recebidos
				}
				// console.log("Dados recebidos: ", response.data);
				// console.log("Estado de loading: ", loading);
			}
		).catch((error) => {
			console.error(error);
			setLoading(true);
		});
		// console.log(data)

	}, [RA]);

	const mudar = async () => {
		// removeItem(RA)
		// setRA('0')

		alert("RA alterado para: "+newRA)
		saveItem("@RA", newRA)
		setRA(newRA)
	}

	return(
		<SafeAreaView>
			<View style={styles.header}>
				<Text style={[styles.textColor, styles.title]}>Minhas Aulas</Text>
			</View>
			<View style={styles.boxRA}>
				<TextInput
					style={styles.textInput}
					placeholder={RA}
					onChangeText={(value) => {setNewRA(value)}}
				/>
				<TouchableOpacity 
					style={styles.mudarBtn}
					onPress={mudar}
				>
					<Text style={styles.btnText}>Mudar</Text>
				</TouchableOpacity>
			</View>
			<ScrollView style={styles.scroll}>
				{loading 
				? 
				(<RAfalho/>)
				: 
				(data.map((item) => {
					return(
						<CardAula key={item} disciplina={item.disciplina} professor={item.professor} predio={item.predio} bloco={item.bloco} sala={item.sala} horaIni={item.horaInicial} horaFim={item.horaFinal}/>
					)
				}))}
			</ScrollView>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	header: {
		backgroundColor: Colors.blue,
		height: 120,
		borderBottomRightRadius: Spacing.borderRadius,
		width: '90%'
	},
	textColor: {
		color: Colors.fonts
	},
	title: {
		fontSize: FontsSizes.h1,
		fontWeight: 'bold',
		textAlign: 'right',
		marginTop: 70,
		paddingRight: 20
	},
	boxRA: {
		flexDirection: 'row',
		alignItems: 'center',
		marginLeft: Spacing.marginContainer,
		marginTop: 10,
		gap: 10,
		marginBottom: 10
	},
	textInput: {
		width: '30%',
		borderBlockColor: 'black',
		borderRadius: 8,
		borderWidth: 1,
		backgroundColor: 'white',
		paddingLeft: 8,
		paddingRight: 8,
		justifyContent: 'center',
		alignItems: 'center'
	},
	mudarBtn: {
		backgroundColor: 'white',
		width: '18%',
		borderRadius: Spacing.borderRadius,
		padding: 4,
		borderWidth: 1
	},
	btnText: {
		textAlign: 'center'
	},
	scroll: {
		height: '77%'
	}
})