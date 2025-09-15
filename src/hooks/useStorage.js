import AsyncStorage from "@react-native-async-storage/async-storage";

const useStorage = () => {

	const getItem = async (key) => {
		try{
			const RA = await AsyncStorage.getItem(key)
			// console.log(RA)
			return JSON.parse(RA) || []

		} catch(e){
			console.log('erro ao buscar:', e)
			return []
		}
	}

	const saveItem = async (key, value) => {
		try{
			await AsyncStorage.setItem(key, JSON.stringify(value))
			
		} catch(e){
			console.log('erro ao salvar:', e)
		}
	}

	const removeItem = async (key, value) => {
		try{
			var ra = await getItem(key)
			console.log(ra)
			await AsyncStorage.removeItem(key, value)
		} catch(e){
			console.log('erro ao limpar: ', e)
		}
	}

	return{
		getItem,
		saveItem,
		removeItem
	}
}

export default useStorage