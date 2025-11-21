import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Airplane } from 'iconsax-react-nativejs';

const Home = () => {
  return (
    <SafeAreaView>
      <Text className='text-3xl'>Home</Text>
      <Airplane />
    </SafeAreaView>
  );
};

export default Home;