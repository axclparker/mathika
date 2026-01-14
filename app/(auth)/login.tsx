import { Box, Text, Button, ButtonText } from '@gluestack-ui/themed';
import { useAuthStore } from '@/store/auth';

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);

  return (
    <Box flex={1} alignItems="center" justifyContent="center">
      <Text fontSize="$2xl" color="$brandPrimary">
        LOGIN MATHIKA
      </Text>

      <Button mt="$4" onPress={login}>
        <ButtonText>ENTRAR</ButtonText>
      </Button>
    </Box>
  );
}
