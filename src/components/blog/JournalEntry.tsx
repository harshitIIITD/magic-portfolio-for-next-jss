"use client";

import { Card, Column, Media, Row, Avatar, Text, Icon, Badge, Flex } from "@once-ui-system/core";
import { formatDate } from "@/utils/formatDate";
import { person } from "@/resources";
import { StampEffect } from "../travel";
import styles from "./JournalEntry.module.scss";

interface JournalEntryProps {
  post: any;
  thumbnail: boolean;
  direction?: "row" | "column";
  location?: string;
}

/**
 * JournalEntry - Travel journal styled blog post component
 *
 * Features:
 * - Journal-style borders and vintage aesthetics
 * - Date stamps with postcard styling
 * - Location badges
 * - Travel stamp decorations
 */
export default function JournalEntry({ post, thumbnail, direction, location }: JournalEntryProps) {
  const entryLocation = post.metadata.location || location;

  return (
    <Card
      fillWidth
      key={post.slug}
      href={`/blog/${post.slug}`}
      transition="micro-medium"
      direction={direction}
      border="neutral-alpha-weak"
      background="surface"
      padding="4"
      radius="l-4"
      gap={direction === "column" ? undefined : "24"}
      s={{ direction: "column" }}
      className={styles.journalEntry}
    >
      {/* Decorative stamp in corner */}
      <div className={styles.stampCorner}>
        <StampEffect icon="stamp" duration={0.5}>
          <Icon name="stamp" size="s" />
        </StampEffect>
      </div>

      {post.metadata.image && thumbnail && (
        <div className={styles.imageFrame}>
          <Media
            priority
            sizes="(max-width: 768px) 100vw, 640px"
            border="neutral-alpha-weak"
            cursor="interactive"
            radius="m"
            src={post.metadata.image}
            alt={"Journal entry image: " + post.metadata.title}
            aspectRatio="16 / 9"
          />
        </div>
      )}

      <Row fillWidth>
        <Column maxWidth={28} paddingY="24" paddingX="l" gap="20" vertical="center">
          {/* Entry header with date and location */}
          <Flex fillWidth gap="12" wrap vertical="center" justify="space-between">
            <Row gap="24" vertical="center">
              <Row vertical="center" gap="16">
                <Avatar src={person.avatar} size="s" />
                <Text variant="label-default-s">{person.name}</Text>
              </Row>
              <Flex gap="8" vertical="center" className={styles.dateStamp}>
                <Icon name="calendar" size="s" />
                <Text variant="body-default-xs" onBackground="neutral-weak">
                  {formatDate(post.metadata.publishedAt, false)}
                </Text>
              </Flex>
            </Row>

            {entryLocation && (
              <Badge size="s" variant="brand" className={styles.locationBadge}>
                <Flex gap="4" vertical="center">
                  <Icon name="location" size="xs" />
                  <Text size="xs">{entryLocation}</Text>
                </Flex>
              </Badge>
            )}
          </Flex>

          {/* Entry title */}
          <Text variant="heading-strong-l" wrap="balance" className={styles.entryTitle}>
            {post.metadata.title}
          </Text>

          {/* Tags */}
          {post.metadata.tag && (
            <Flex gap="8" wrap>
              {(Array.isArray(post.metadata.tag) ? post.metadata.tag : [post.metadata.tag]).map(
                (tag: string, index: number) => (
                  <Badge key={index} size="s" variant="neutral">
                    {tag}
                  </Badge>
                )
              )}
            </Flex>
          )}
        </Column>
      </Row>
    </Card>
  );
}
