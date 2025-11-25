import { SafeAreaView } from 'react-native-safe-area-context'; /*Esta linea importa el componente SafeAreaView de react-native previamente instalado*/
import { Sms } from 'iconsax-react-nativejs'; /*Esta linea importa los iconos de la librería Iconsax*/
import { Text } from 'react-native';

const SearchPlace = () => {
    return (
        <SafeAreaView className='bg-white'>
            <Text className='text-3xl'>Search Place</Text>
            <Sms size={100} color={'#000'} />
        </SafeAreaView>
    );
}

export default SearchPlace