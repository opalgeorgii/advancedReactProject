import { Heading, Box, Image, Text, VStack } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import React from "react";

const Card = ({ title, description, imageSrc }) => {
  // Implement the UI for the Card component according to the instructions.
  // You should be able to implement the component with the elements imported above.
  // Feel free to import other UI components from Chakra UI if you wish to.
  return (
    <Box background="#fff" color="black" overflow="hidden" borderRadius="10">
      <Image src={imageSrc} alt="projects" borderBottomRadius="10" w="100%"></Image>
      <VStack align="start" p="4">
        <Heading as="h2" size="md">
          {title}
        </Heading>
        <Text fontSize="md" color="grey">
          {description}
        </Text>
        <a href="#">
          <Text fontSize="sm" as="b">
            See more <FontAwesomeIcon icon={faArrowRight} size="1x" />
          </Text>
        </a>
      </VStack>
    </Box>
  );
};

export default Card;
