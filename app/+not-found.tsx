import { Box, Text } from "@gluestack-ui/themed";
import { Link, Stack } from "expo-router";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <Box
        flex={1}
        alignItems="center"
        justifyContent="center"
        px="$5"
        bg="$backgroundLight0"
      >
        <Text fontSize="$xl" fontWeight="$bold" mb="$2">
          Esta pantalla no existe
        </Text>

        <Link href="/">
          <Text color="$brandPrimary" mt="$3">
            Volver al inicio
          </Text>
        </Link>
      </Box>
    </>
  );
}
