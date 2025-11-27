import { SafeAreaView } from 'react-native-safe-area-context'; /*Esta linea importa el componente SafeAreaView de react-native previamente instalado*/
import { Sms, Lock, SearchNormal1 } from 'iconsax-react-nativejs'; /*Esta linea importa los iconos de la librería Iconsax*/
import * as eva from '@eva-design/eva';
import { ApplicationProvider, Button, Layout } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import { useRouter } from "expo-router";

const Index = () => {
    const router = useRouter();
    return (
        <ApplicationProvider {...eva} theme={eva.light}>
            <SafeAreaView className='bg-white'>
                <Sms size={100} color={'#000'} />
                <Lock size={100} color={'#000'} />
                <SearchNormal1 size={100} color={'#000'} />
                <Layout
                style={styles.container}
                level='1'
                >
                    <Button
                        style={styles.button}
                        appearance='filled'
                        onPress={() => { (
                            router.push('/sign-up'))
                        }}
                         >
                        Go to Sign Up
                        </Button>
                </Layout>
            </SafeAreaView>
        </ApplicationProvider>
    );
}


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    marginHorizontal: 8,
  },
  button: {
    margin: 2,
  },
});
export default Index