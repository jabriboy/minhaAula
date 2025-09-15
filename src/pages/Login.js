import React, { useState, useEffect } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, FontsSizes, Spacing} from '../styles'
import useStorage from '../hooks/useStorage';

export default function Login({ navigation }){
	const [RA, setRA] = useState('')

	const { saveItem, getItem } = useStorage()

	useEffect(() => {
		async function getRA(){
			const raSalvo = await getItem("@RA")
			// console.log('ra:', typeof raSalvo)
			if (Array.isArray(raSalvo) && raSalvo.length === 0){

			} else{
				navigation.navigate('Main')
			}
		}
		getRA()
	
	}, []);

	const goToMain = () => {
		if(RA != ''){
			if(RA.includes('.')){
				// busca na API (caso ache RA válido salva no AsyncStorage e avança)
				saveItem("@RA", RA)
				navigation.navigate('Main')
			}
			else{
				alert('padrão de RA inválido')
			}
		}
		else{
			alert('por favor digite seu RA')
		}
	}

	return(
		<SafeAreaView style={styles.safeArea}>
			<View style={styles.box}>
				<Text style={[styles.title, styles.textColor]}>Minhas Aulas</Text>
				<Text style={[styles.text, styles.textColor]}>Encontre suas aulas de forma fácil e rápida</Text>

				<View style={styles.boxInput}>
					<Text style={[styles.obs, styles.textColor]}>obs: Digite seu RA com o uso do "."</Text>
					<TextInput
						style={styles.textInput}
						placeholder='RA: XXX.XXXXXX'
						onChangeText={(value) => {setRA(value)}}
					/>
				</View>

				<View style={styles.boxRA}>
					<TouchableOpacity 
						style={styles.btnCadastrarRA}
						onPress={goToMain}
					>
						<Text style={styles.textBtn}>confirmar</Text>
					</TouchableOpacity>
				</View>
			</View>
		</SafeAreaView>
	)
}

const styles = StyleSheet.create({
	safeArea: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center'
	},
	textColor: {
		color: Colors.fonts,
		textAlign: 'center'
	},
	box: {
		backgroundColor: Colors.blue,
		padding: Spacing.padding,
		borderRadius: Spacing.borderRadius,
		width: '80%',
		marginBottom: 40
	},
	title: {
		fontSize: FontsSizes.h1,
		marginBottom: 10,
		fontWeight: 'bold'
	},
	text: {
		fontSize: FontsSizes.h2,
		marginBottom: 40
	},
	boxInput: {
		justifyContent: 'center',
		alignItems: 'center'
	},
	obs: {
		fontSize: FontsSizes.p,
		fontWeight: 'bold'
	},
	textInput: {
		width: '80%',
		borderBlockColor: 'black',
		borderRadius: 8,
		borderWidth: 1,
		backgroundColor: 'white',
		paddingLeft: 8,
		paddingRight: 8,
		marginBottom: 20
	},
	boxRA: {
		justifyContent: 'center',
		alignItems: 'center'
	},
	btnCadastrarRA: {
		backgroundColor: 'white',
		width: '40%',
		borderRadius: Spacing.borderRadius,
		padding: 8
	},
	textBtn: {
		textAlign: 'center',
		fontSize: 14,
		fontWeight: 'bold',
		textTransform: 'uppercase'
	}
})