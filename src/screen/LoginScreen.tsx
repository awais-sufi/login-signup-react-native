import React from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Feather from 'react-native-vector-icons/Feather';
import { useNavigation, NavigationProp } from '@react-navigation/native';

// Example navigation type — adjust to match your app's routes
type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Main: undefined;
};

// Loosen type to avoid vector icon mismatch
interface InputFieldProps extends TextInputProps {
  icon: React.ComponentType<any>; // <-- accept any valid component type
  iconName: string;
  placeholder: string;
  secure?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  icon: IconComponent,
  iconName,
  placeholder,
  secure,
  ...rest
}) => (
  <View style={styles.inputContainer}>
    <IconComponent
      style={styles.inputIcon}
      name={iconName}
      size={30}
      color="#9A9A9A"
    />
    <TextInput
      style={styles.textInput}
      placeholder={placeholder}
      secureTextEntry={secure}
      placeholderTextColor="#9A9A9A"
      {...rest}
    />
  </View>
);

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const handleNavigateToSignup = () => {
    navigation.navigate('Signup');
  };

  const handleMain = () => {
    navigation.navigate('Main');
  };

  return (
    <View style={styles.container}>
      <Image
        style={styles.topImage}
        source={require('../assets/Topvector.png')}
      />

      <Text style={styles.helloText}>Hello</Text>
      <Text style={styles.subtitle}>Sign in to your account</Text>

      <InputField icon={FontAwesome} iconName="user" placeholder="Username" />
      <InputField
        icon={Fontisto}
        iconName="locked"
        placeholder="Password"
        secure
      />

      <Text style={styles.forgotText}>Forgot your password?</Text>

      <View style={styles.signInContainer}>
        <TouchableOpacity onPress={handleMain}>
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>
        <LinearGradient
          colors={['#F97794', '#623AA2']}
          style={styles.linearGradient}
        >
          <Feather name="arrow-right" size={30} color="white" />
        </LinearGradient>
      </View>

      <TouchableOpacity onPress={handleNavigateToSignup}>
        <Text style={styles.bottomText}>
          Don&apos;t have an account?{' '}
          <Text style={styles.createText}>Create</Text>
        </Text>
      </TouchableOpacity>

      <View style={styles.leftVector}>
        <ImageBackground
          style={styles.bottomImage}
          source={require('../assets/Bottomvector.png')}
        />
      </View>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
    position: 'relative',
  },
  topImage: {
    width: '100%',
    height: 130,
  },
  helloText: {
    textAlign: 'center',
    fontSize: 70,
    color: '#262626',
    fontWeight: '500',
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 20,
    color: '#262626',
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    height: 50,
    elevation: 10,
    marginHorizontal: 40,
    marginVertical: 20,
    borderRadius: 20,
  },
  inputIcon: {
    marginLeft: 15,
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
  },
  forgotText: {
    color: '#BEBEBE',
    textAlign: 'right',
    width: '90%',
    fontSize: 15,
    alignSelf: 'center',
  },
  signInContainer: {
    flexDirection: 'row',
    marginTop: 120,
    justifyContent: 'flex-end',
    width: '90%',
    alignSelf: 'center',
  },
  signInText: {
    color: '#262626',
    fontSize: 25,
    fontWeight: 'bold',
  },
  linearGradient: {
    height: 34,
    width: 56,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },
  bottomText: {
    color: '#262626',
    textAlign: 'center',
    fontSize: 18,
    marginTop: 120,
  },
  createText: {
    textDecorationLine: 'underline',
  },
  leftVector: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  bottomImage: {
    height: 350,
    width: 220,
  },
});
