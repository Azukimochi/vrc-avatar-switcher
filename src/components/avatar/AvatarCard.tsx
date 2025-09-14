import { Avatar, CurrentUser } from '@/lib/models';
import { ActionIcon, BackgroundImage, Badge, Button, Card, Divider, Group, Text, Tooltip } from '@mantine/core';
import TagManagerButton from './TagManagerButton';
import { IconX } from '@tabler/icons-react';
import { Tag } from '@/lib/db';

interface AvatarCardProps {
  avatar: Avatar;
  avatarTags: Array<Tag>
  currentUser: CurrentUser;
  isActiveAvatar: boolean;
  pendingSwitch: boolean;
  imageSize: number | null;
  selectedTags: Array<string>;
  onAvatarSwitchClicked: (avatarId: string) => void;
  handlerRegisterAvatarTag: (tagName: string, currentUserId: string, avatarId: string, color: string) => Promise<void>;
  handlerRemoveAvatarTag: (tagName: string, avatarId: string, currentUserId: string) => Promise<void>;
}

const AvatarCard = (props: AvatarCardProps) => {
  const handleSwitch = () => {
    if (props.isActiveAvatar) return;
    props.onAvatarSwitchClicked(props.avatar.id);
  };

  return (
    <Card
      shadow='lg'
      radius="md"
      withBorder
      bg={props.isActiveAvatar ? 'dark' : ''}
      // アクティブの場合には外枠をオレンジに
      style={props.isActiveAvatar ? { border: '2px solid var(--mantine-color-orange-7)' } : undefined}
    >
      <BackgroundImage
        radius="md"
        src={props.avatar.thumbnailImageUrl}
      >
      <Button
          // CSS Variables を style で直接指定
          style={{
            // 横を右寄せ（inner の justify-content）
            '--button-justify': 'flex-end',

            // 高さ・左右パディングを CSS 変数で明示
            '--button-height': `${props.imageSize || 120}px`,
            '--button-padding-x': 'var(--mantine-spacing-sm)',

            // 文字を下に押し下げる量（= 上パディング）を変数化
            // ボタン高さ − (h2 の font-size × line-height) − 余白
            '--avatar-button-bottom-offset':
              'max(0px, calc(var(--button-height) - (var(--mantine-h2-font-size) * var(--mantine-h2-line-height)) - var(--mantine-spacing-xs)))',

            // 文字色をアクティブの場合には濃いオレンジに、非アクティブなら白に
            color: props.isActiveAvatar ? 'var(--mantine-color-orange-7)' : 'var(--mantine-color-yellow-3)',

            // 文字の影に白を付与して、背景画像に埋もれないように
            textShadow: '0 0 3px rgba(63, 63, 63, 0.8)', // 白い影を追加

            // 上パディングだけ CSS 変数の値を使って適用
            paddingBlockStart: 'var(--avatar-button-bottom-offset)',

            // すでにアクティブの場合はクリックできないように
            pointerEvents: props.isActiveAvatar ? 'none' : 'auto',
          } as React.CSSProperties}

          // 既存プロップはそのまま
          variant="gradient"
          gradient={{ from: 'transparent', to: 'rgba(158, 158, 158, 0.4)', deg: 180 }}
          fullWidth
          fz="h2"
          radius="sm"
          loading={props.pendingSwitch && !props.isActiveAvatar}
          onClick={handleSwitch}
        >
          {props.isActiveAvatar ? 'Active' : 'Select'}
        </Button>
      </BackgroundImage>

      <Card.Section p="sm" h="48px">
        <Tooltip label={props.avatar.name}>
          <Text
            fw={500}
            size="md"
            // テキストが長い場合に省略表示
            style={{
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {props.avatar.name}
          </Text>
        </Tooltip>
      </Card.Section>
      <Divider />
      <Card.Section p="sm">
          <Group gap="xs">
            {props.avatarTags.map((tag) => (
              <Badge color={tag.color || 'gray'} key={tag.display_name}>
                {tag.display_name}
                <ActionIcon
                  size={13}
                  color="dark"
                  variant="transparent"
                  onClick={() => {
                    props.handlerRemoveAvatarTag(tag.display_name, props.avatar.id, props.currentUser.id);
                  }}
                  style={{ marginLeft: 4, paddingTop: 3 }}
                >
                  <IconX />
                </ActionIcon>
              </Badge>
            ))}
            {props.avatarTags.length === 0 && <Text c="dimmed" fz="sm">タグが設定されていません</Text>}
            <TagManagerButton
              avatarId={props.avatar.id}
              tags={props.avatarTags}
              currentUserId={props.currentUser.id}
              handlerRegisterAvatarTag={props.handlerRegisterAvatarTag}
              handlerRemoveAvatarTag={props.handlerRemoveAvatarTag}
            />
          </Group>
      </Card.Section>
    </Card>
  );
};

export default AvatarCard;