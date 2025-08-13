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
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation, NavigationProp } from '@react-navigation/native';

// Example navigation type (replace 'RootStackParamList' with your actual navigation type)
type RootStackParamList = {
  Signup: undefined;
  Login: undefined;
};

interface InputFieldProps extends TextInputProps {
  icon: React.ComponentType<any>;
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

const SignupScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const handleSignup = () => {
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      {/* Top Vector */}
      <Image
        style={styles.topImage}
        source={require('../assets/Topvector.png')}
      />

      {/* Title */}
      <Text style={styles.signupTitle}>Create Account</Text>

      {/* Input Fields */}
      <InputField icon={FontAwesome} iconName="user" placeholder="Username" />
      <InputField
        icon={Fontisto}
        iconName="locked"
        placeholder="Password"
        secure
      />
      <InputField
        icon={MaterialIcons}
        iconName="email"
        placeholder="E-mail"
        keyboardType="email-address"
      />
      <InputField
        icon={Entypo}
        iconName="mobile"
        placeholder="Mobile"
        keyboardType="phone-pad"
      />

      {/* Signup Button */}
      <TouchableOpacity onPress={handleSignup} style={styles.signInContainer}>
        <Text style={styles.signInText}>Create</Text>
        <LinearGradient
          colors={['#F97794', '#623AA2']}
          style={styles.linearGradient}
        >
          <Feather name="arrow-right" size={30} color="white" />
        </LinearGradient>
      </TouchableOpacity>

      {/* Social Media Login */}
      <Text style={styles.bottomText}>
        Or create account using social media
      </Text>
      <View style={styles.socialIcons}>
        <Entypo
          style={styles.socialButton}
          name="facebook-with-circle"
          size={30}
          color="#444C94"
        />
        <Entypo
          style={styles.socialButton}
          name="twitter-with-circle"
          size={30}
          color="#33BADB"
        />
        <AntDesign
          style={styles.socialButton}
          name="google"
          size={30}
          color="#973434"
        />
      </View>

      {/* Bottom Vector */}
      <View style={styles.leftVector}>
        <ImageBackground
          style={styles.bottomImage}
          source={require('../assets/Bottomvector.png')}
        />
      </View>
    </View>
  );
};

export default SignupScreen;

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
  signupTitle: {
    textAlign: 'center',
    fontSize: 30,
    marginTop: 100,
    color: '#262626',
    marginBottom: 30,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    height: 50,
    elevation: 5,
    marginHorizontal: 40,
    marginVertical: 10,
    borderRadius: 20,
    paddingHorizontal: 10,
  },
  inputIcon: {
    marginHorizontal: 5,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
  },
  signInContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '90%',
    marginTop: 40,
    alignSelf: 'center',
  },
  signInText: {
    color: '#262626',
    fontSize: 25,
    fontWeight: 'bold',
  },
  linearGradient: {
    height: 40,
    width: 56,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  bottomText: {
    color: '#262626',
    textAlign: 'center',
    fontSize: 16,
    marginTop: 20,
  },
  socialIcons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  socialButton: {
    backgroundColor: 'white',
    elevation: 3,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 50,
  },
  leftVector: {
    position: 'absolute',
    bottom: 0,
    left: 0,
  },
  bottomImage: {
    height: 220,
    width: 160,
  },
});
