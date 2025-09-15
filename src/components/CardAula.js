import { useState } from 'react'
import { View, StyleSheet, Text } from "react-native";
import { Colors, Spacing, FontsSizes } from "../styles";

export default function CardAula(props){
	
	return(
		<View style={styles.card}>
			<View style={styles.titleBox}>
				<Text style={styles.title}>{props.disciplina}</Text>
			</View>
			<View style={styles.linha}>
				<View style={styles.backgroundSubject}>
					<Text style={styles.subject}>Professor:</Text>
				</View>
				<Text style={styles.text}>{props.professor}</Text>
			</View>
			<View style={styles.linha}>
				<View style={styles.backgroundSubject}>
					<Text style={styles.subject}>Local:</Text>
				</View>
				<Text style={styles.text}>{props.predio} | {props.bloco} | {props.sala}</Text>
			</View>
			<View style={styles.linha}>
				<View style={styles.backgroundSubject}>
					<Text style={styles.subject}>Horário:</Text>
				</View>
				<Text style={styles.text}>{props.horaIni}h - {props.horaFim}h</Text>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	card: {
		backgroundColor: 'white',
		marginBottom: 10,
		marginTop: 40,
		marginLeft: Spacing.marginContainer,
		marginRight: Spacing.marginContainer,
		borderRadius: Spacing.borderRadius,
		padding: 10,
		paddingTop: Spacing.padding,
		borderWidth: 1
	},
	titleBox: {
		backgroundColor: Colors.blue,
		padding: 4,
		borderRadius: Spacing.borderRadius,
		marginTop: -35,
		marginBottom: 10
	},
	title: {
		color: Colors.fonts,
		textAlign: 'center',
		fontSize: FontsSizes.h2,
	},
	linha: {
		flexDirection: 'row',
		gap: 5,
		marginBottom: 4,
		alignItems: 'center'
	},
	backgroundSubject: {
		backgroundColor: 'lightgrey',
		borderRadius: Spacing.borderRadius,
		padding: 8,
	},
	subject: {
		textAlign: 'center'
	},
	text: {
		flex: 1,
		textTransform: 'capitalize'
	}
})