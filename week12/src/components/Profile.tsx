import { Box, Container, Heading, Text, Card, Flex, Avatar, Badge, Separator } from '@radix-ui/themes';

function Profile() {
    return (
        <Container size="3" py="6">
            <Card>
                <Flex direction="column" gap="4">
                    <Avatar 
                        size="8"
                        radius="full"
                        fallback="SP"
                        color="blue"
                    />
                    <Box>
                        <Heading size="7">Chayanan Inami</Heading>
                        <Text size="3" color="gray"></Text>
                    </Box>
                </Flex>
                
                <Separator size="4" />
                <Box>
                    <Heading size="5" mb="3">
                        About Me
                    </Heading>
                    <Text>
                        12345
                    </Text>
                </Box>

                <Separator size="4" />
                <Box>
                    <Heading size="5" mb="3">
                        Education
                    </Heading>
                    <Card mb="3">
                        <Flex direction="column" gap="2">
                            <Heading size="4">ปริญญาตรี วิศวกรรมศาสตร์บัณฑิต</Heading>
                            <Text color="gray">สาขาวิศวกรรมคอมพิวเตอร์</Text>
                            <Text color="gray">มหาวิทยาลัยธุรกิจบัณฑิต</Text>
                            <Text size="2" color="gray">2566 - Now</Text>
                        </Flex>
                    </Card>
                </Box>

                <Separator size="4" />

                <Box>
                    <Heading size="5" mb="3">
                        Skill
                    </Heading>
                    <Flex gap="2" wrap="wrap">
                        <Badge size="2" color="blue">HTML/CSS</Badge>
                        <Badge size="2" color="green">JavaScript</Badge>
                        <Badge size="2" color="red">React</Badge>
                        <Badge size="2" color="yellow">Tailwind</Badge>
                    </Flex>

                </Box>
            </Card>
        </Container>
    );
}

export default Profile;