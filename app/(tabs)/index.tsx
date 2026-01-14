import { Box, Text } from "@gluestack-ui/themed";

export default function HomeScreen() {
  return (
    <Box flex={1} alignItems="center" justifyContent="center" bg="$background">
      <Text color="$brandPrimary">Bienvenido</Text>
    </Box>
  );
}
