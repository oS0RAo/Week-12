import { Box, Container, Heading, Text, Card, Flex } from '@radix-ui/themes';

function Home() {
    return (
        <Container size="3" py="6">
            <Box>
                <Heading size="8" mb="4">
                    Welcome
                </Heading>
                <Text size="5" mb="6" color='gray'>
                    Website Profile
                </Text>
                <Flex direction="column" gap="4">
                    <Card>
                        <Heading size="5" mb="2">
                            About Website
                        </Heading>
                        <Text>
                            ...........
                        </Text>
                    </Card>

                    <Card>
                        <Heading size="5" mb="2">
                            Using Technology
                        </Heading>
                        <Text>
                            React 19 + Tyscript<br />
                            React Router
                        </Text>
                    </Card>
                </Flex>
            </Box>
        </Container>
    );
}

export default Home;