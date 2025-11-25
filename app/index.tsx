import { SafeAreaView } from 'react-native-safe-area-context'; /*Esta linea importa el componente SafeAreaView de react-native previamente instalado*/
import { Sms, Lock, SearchNormal1 } from 'iconsax-react-nativejs'; /*Esta linea importa los iconos de la librería Iconsax*/
import * as eva from '@eva-design/eva';
import { ApplicationProvider, Button, Layout, Text } from '@ui-kitten/components';
import { StyleSheet } from 'react-native';
import { useState } from 'react';

const Index = () => {
    const [counter, setCounter] = useState(0);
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
                    <Button onPress={() => setCounter(counter + 1)}>
                        BUTTON
                    </Button>
                    <Text style={styles.text}>
                        {`Pressed ${counter} times`}
                    </Text>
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
});
export default Index