import type { Meta, StoryObj } from '@storybook/react';
import DeepDive from '@/components/DeepDive';

const meta = {
  title: 'Components/DeepDive',
  component: DeepDive,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: { type: 'text' },
      description: 'The main heading for the deep dive section',
    },
    description: {
      control: { type: 'text' },
      description: 'A brief description or subtitle text',
    },
    variant: {
      control: { type: 'radio' },
      options: ['default', 'editorial', 'minimal'],
      description: 'Visual style variant of the deep dive container',
    },
    children: {
      control: { type: 'text' },
      description: 'Main content area for detailed information',
    },
  },
} satisfies Meta<typeof DeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Understanding Market Trends',
    description: "Explore the latest developments and insights in today's dynamic marketplace",
    children: "This comprehensive analysis covers key market indicators, emerging patterns, and strategic recommendations for navigating current economic conditions. Our research team has identified several critical factors that are shaping the landscape.",
    variant: 'default',
  },
  parameters: {
    docs: {
      description: {
        story: 'The default variant uses a warm beige background (#FAF8F5) with moderate padding and shadow for a welcoming, informative appearance.',
      },
    },
  },
};

export const Editorial: Story = {
  args: {
    title: 'The Future of Sustainable Design',
    description: 'An in-depth exploration of how environmental consciousness is reshaping creative industries',
    children: "From renewable materials to circular design principles, the creative industry is undergoing a fundamental transformation. This editorial examines the pioneers leading this change and the methodologies they're employing to create more sustainable practices.",
    variant: 'editorial',
  },
  parameters: {
    docs: {
      description: {
        story: 'The editorial variant features increased padding (p-12), rounded corners (rounded-3xl), and a softer shadow for premium content presentation.',
      },
    },
  },
};

export const Minimal: Story = {
  args: {
    title: 'Quick Insights',
    description: 'Essential information presented in a clean, distraction-free format',
    children: 'Key takeaways and actionable insights delivered without visual clutter. This format prioritizes readability and quick consumption of important information.',
    variant: 'minimal',
  },
  parameters: {
    docs: {
      description: {
        story: 'The minimal variant uses a white background with reduced padding (p-6) and subtle shadow for a clean, focused presentation.',
      },
    },
  },
};

export const TitleOnly: Story = {
  args: {
    title: 'Important Announcement',
    variant: 'default',
  },
  argTypes: {
    description: {
      table: {
        disable: true,
      },
    },
    children: {
      table: {
        disable: true,
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: "Demonstrates the component's flexibility when only a title is needed.",
      },
    },
  },
};
