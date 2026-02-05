"use client";

import {
  AvatarGroup,
  Carousel,
  Column,
  Flex,
  Heading,
  SmartLink,
  Text,
  Icon,
  Badge,
  Row,
} from "@once-ui-system/core";
import { StampEffect } from "./travel";
import styles from "./DestinationCard.module.scss";

interface DestinationCardProps {
  href: string;
  priority?: boolean;
  images: string[];
  title: string;
  content: string;
  description: string;
  avatars: { src: string }[];
  link: string;
  // Travel-themed additions
  destination?: string;
  coordinates?: string;
  travelDate?: string;
  duration?: string;
  tags?: string[];
}

/**
 * DestinationCard - Travel-themed project card component
 *
 * Presents projects as destinations with coordinates, travel stamps,
 * and location-based metadata
 */
export const DestinationCard: React.FC<DestinationCardProps> = ({
  href,
  images = [],
  title,
  content,
  description,
  avatars,
  link,
  destination,
  coordinates,
  travelDate,
  duration,
  tags,
}) => {
  return (
    <Column fillWidth gap="m" className={styles.destinationCard}>
      <Carousel
        sizes="(max-width: 960px) 100vw, 960px"
        items={images.map((image) => ({
          slide: image,
          alt: title,
        }))}
      />
      <Flex
        s={{ direction: "column" }}
        fillWidth
        paddingX="s"
        paddingTop="12"
        paddingBottom="24"
        gap="l"
      >
        {/* Destination header with location pin */}
        <Flex fillWidth vertical="center" gap="12" wrap>
          <StampEffect icon="mapPin" duration={0.4}>
            <Icon name="location" size="m" />
          </StampEffect>
          <Flex flex={5} direction="column" gap="8">
            {destination && (
              <Flex gap="8" vertical="center">
                <Badge size="s" variant="neutral">
                  {destination}
                </Badge>
                {coordinates && (
                  <Text
                    size="xs"
                    variant="body-default-s"
                    onBackground="neutral-weak"
                    className={styles.coordinates}
                  >
                    {coordinates}
                  </Text>
                )}
              </Flex>
            )}
            {title && (
              <Heading as="h2" wrap="balance" variant="heading-strong-xl">
                {title}
              </Heading>
            )}
          </Flex>
        </Flex>

        {/* Journey metadata */}
        {(travelDate || duration) && (
          <Row gap="16" wrap>
            {travelDate && (
              <Flex gap="8" vertical="center">
                <Icon name="calendar" size="s" />
                <Text size="s" variant="body-default-s" onBackground="neutral-weak">
                  {travelDate}
                </Text>
              </Flex>
            )}
            {duration && (
              <Flex gap="8" vertical="center">
                <Icon name="path" size="s" />
                <Text size="s" variant="body-default-s" onBackground="neutral-weak">
                  {duration}
                </Text>
              </Flex>
            )}
          </Row>
        )}

        {/* Main content */}
        {(avatars?.length > 0 || description?.trim() || content?.trim() || tags) && (
          <Column flex={7} gap="16">
            {avatars?.length > 0 && <AvatarGroup avatars={avatars} size="m" reverse />}
            {description?.trim() && (
              <Text wrap="balance" variant="body-default-s" onBackground="neutral-weak">
                {description}
              </Text>
            )}

            {/* Travel tags */}
            {tags && tags.length > 0 && (
              <Flex gap="8" wrap>
                {tags.map((tag, index) => (
                  <Badge key={index} size="s" variant="brand">
                    {tag}
                  </Badge>
                ))}
              </Flex>
            )}

            {/* Action links */}
            <Flex gap="24" wrap>
              {content?.trim() && (
                <SmartLink
                  suffixIcon="arrowRight"
                  style={{ margin: "0", width: "fit-content" }}
                  href={href}
                >
                  <Text variant="body-default-s">Explore destination</Text>
                </SmartLink>
              )}
              {link && (
                <SmartLink
                  suffixIcon="arrowUpRightFromSquare"
                  style={{ margin: "0", width: "fit-content" }}
                  href={link}
                >
                  <Text variant="body-default-s">Visit location</Text>
                </SmartLink>
              )}
            </Flex>
          </Column>
        )}
      </Flex>
    </Column>
  );
};
