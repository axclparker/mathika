import { Box, Button, Text } from '@gluestack-ui/themed';
import { Link } from 'expo-router';
import { useAuthStore } from '@/store/auth';

export default function RegisterScreen() {
  const login = useAuthStore((state) => state.login);

  return (
    <Box flex={1} alignItems="center" justifyContent="center" px="$6">
      <Text fontSize="$2xl" mb="$4" color="$brandPrimary">
        Crear cuenta
      </Text>

      <Button onPress={login} mt="$4">
        <Text color="$white">Registrarme</Text>
      </Button>

      <Link href="/login">
        <Text mt="$4" color="$brandPrimary">
          Ya tengo cuenta
        </Text>
      </Link>
    </Box>
  );
}
