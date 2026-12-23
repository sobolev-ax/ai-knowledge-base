import { fn } from "storybook/test";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, Text } from "@atoms";
import { PageLayout, PageLayoutBody } from "@layouts";

const meta = {
  title: "Atoms/Button",
  component: Button,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  args: { children: "Button", onClick: fn() },
  render: () => (
    <PageLayout>
      <PageLayoutBody>
        <Text as="h1" size="heading_1">
          Button
        </Text>
        <Button onClick={fn()}>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button loading>Saving</Button>
        <Button disabled>Disabled</Button>
        <Button as="link" href="#example" rightIcon="arrowRight">
          Link button
        </Button>
      </PageLayoutBody>
    </PageLayout>
  ),
};
