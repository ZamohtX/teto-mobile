import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import api from './src/services/api';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Campos vazios', 'Por favor, preencha e-mail e senha.');
      return;
    }

    try {
      setLoading(true);
      // Chama a rota de login do backend
      const response = await api.post('/auth/login', {
        email: email.toLowerCase(),
        password: password
      });

      console.log('Login Sucesso:', response.data);
      Alert.alert('Bem-vindo!', `Olá, ${response.data.user.name}`);
      
      // AQUI: Futuramente vamos salvar o token e navegar

    } catch (error: any) {
      console.error(error);
      if (error.response) {
        // Erro retornado pelo Backend (ex: 401 Unauthorized)
        Alert.alert('Erro no Login', error.response.data.message || 'Credenciais inválidas.');
      } else if (error.request) {
        // Erro de rede (não alcançou o backend)
        Alert.alert('Erro de Conexão', 'Não foi possível conectar ao servidor. Verifique o Ngrok/Internet.');
      } else {
        Alert.alert('Erro', 'Ocorreu um erro inesperado.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Teto</Text>
        <Text style={styles.subtitle}>Organização sob o mesmo teto.</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>E-mail</Text>
        <TextInput 
          style={styles.input} 
          placeholder="seu@email.com" 
          placeholderTextColor="#64748B"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput 
          style={styles.input} 
          secureTextEntry 
          placeholder="********" 
          placeholderTextColor="#64748B"
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity 
          style={styles.button} 
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#0F172A" />
          ) : (
            <Text style={styles.buttonText}>Entrar na Casa</Text>
          )}
        </TouchableOpacity>
      </View>
      
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    padding: 24,
  },
  header: { marginBottom: 48, alignItems: 'center' },
  title: { fontSize: 42, fontWeight: 'bold', color: '#38BDF8', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#94A3B8' },
  form: { gap: 16 },
  label: { color: '#E2E8F0', fontSize: 14, fontWeight: '600', marginBottom: 4 },
  input: {
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 8,
    padding: 12,
    color: '#FFF',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#38BDF8',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    height: 56,
    justifyContent: 'center'
  },
  buttonText: { color: '#0F172A', fontWeight: 'bold', fontSize: 16 },
});