import { View, Text } from 'react-native'
import { TextInput } from '@/shared/components/Input/Input';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Sms, Lock, SearchNormal1 } from 'iconsax-react-nativejs';

const Home = () => {
    return (
        <SafeAreaView className='bg-white'>
            <Text >Home</Text>
            <TextInput 
                placeholder='Email'
                type='email'
                icon={Sms}
            />
            <TextInput 
                placeholder='Password'
                type='password'
                icon={Lock}
            />
            <TextInput
            placeholder="Email"
            type="email"
            icon={Sms}
            iconPosition="left"
            />

            <TextInput
            placeholder="Password"
            type="password"
            icon={Lock}     
            iconPosition="left"
            />
            <TextInput
            placeholder='¿A donde vamos hoy?'
            type='text'
            icon={SearchNormal1}
            />
            <TextInput
            placeholder='Ingrese su edad'
            type='number'
            icon={SearchNormal1}
            />
        </SafeAreaView>
    );
}

export default Home