import type { Meta, StoryObj } from "@storybook/react";
import Test from "@/components/Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { type: "text" },
      description: "Content to be rendered inside the card container",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the card",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children:
      "This is a basic card container with rounded corners, padding, and shadow.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "A basic card container with default styling including bg-card background, rounded-3xl corners, p-6 padding, and soft shadow.",
      },
    },
  },
};

export const WithComplexContent: Story = {
  render: () => (
    <Test>
      <div className="mb-6">
        <h2 className="font-['Fraunces'] text-2xl font-bold text-foreground mb-4">
          Profile Header
        </h2>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-muted rounded-full" />
          <div>
            <p className="font-semibold text-foreground">John Doe</p>
            <p className="text-sm text-muted-foreground">john@example.com</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 py-4 border-y border-border">
        <div className="text-center">
          <p className="font-['Fraunces'] text-2xl font-bold text-foreground">
            12
          </p>
          <p className="text-muted-foreground text-xs">Trips</p>
        </div>
        <div className="text-center border-x border-border">
          <p className="font-['Fraunces'] text-2xl font-bold text-foreground">
            8
          </p>
          <p className="text-muted-foreground text-xs">Wishlists</p>
        </div>
        <div className="text-center">
          <p className="font-['Fraunces'] text-2xl font-bold text-foreground">
            24
          </p>
          <p className="text-muted-foreground text-xs">Reviews</p>
        </div>
      </div>
    </Test>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates how the Test component works with complex nested content, similar to its usage in the UserProfileStoryboard where it contains profile information, stats, and navigation tabs.",
      },
    },
  },
};

export const WithCustomStyling: Story = {
  args: {
    children:
      "This card has additional custom styling applied through the className prop.",
    className: "mb-6 border-2 border-primary/20",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows how the className prop can be used to extend the default styling with additional CSS classes, as seen in the real usage where 'mb-6' is applied for margin.",
      },
    },
  },
};
