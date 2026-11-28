import type { Meta, StoryObj } from '@storybook/react-vite';

import type { ContentBlock_Text_Data, Question_SelectMultipleAnswers_Data } from '@svitlo/engine/runtime';

import { toQuestionProps, type QuestionViewProps } from '../../../../questionPresentation';
import { enUiKitMessages } from '../../../../testing/uiKitMessages.unit.fx';
import { SelectMultipleAnswers } from './SelectMultipleAnswers';

const text = (slug: string, value: string): ContentBlock_Text_Data => ({
  id:
    '00000000-0000-4000-8000-' +
    Array.from(slug)
      .reduce((sum, char) => sum + char.charCodeAt(0), 1)
      .toString(16)
      .padStart(12, '0'),
  slug,
  type: 'text',
  params: {},
  locale: { value },
});
const ordered = (...blocks: ContentBlock_Text_Data[]) => ({
  children: blocks.map(block => block.slug),
  ...Object.fromEntries(blocks.map(block => [block.slug, block])),
});
const response: Question_SelectMultipleAnswers_Data = {
  type: 'selectMultipleAnswers',
  id: '00000000-0000-4000-8000-000000000001',
  slug: 'multipleStory',
  params: { assessmentMethod: 'retrieval', restrictions: [] },
  locale: {},
  content: {
    question: ordered(text('prompt', 'Select the prime numbers.')),
    answers: {
      correct: ordered(text('two', '2'), text('five', '5')),
      incorrect: ordered(text('four', '4')),
      distractors: ordered(text('six', '6')),
    },
    explanation: ordered(text('explanation', '2 and 5 are prime numbers.')),
  },
};

const meta = {
  title: 'Questions/Select multiple answers',
  component: SelectMultipleAnswers,
  tags: ['autodocs'],
  args: {
    response: toQuestionProps(response) as Extract<QuestionViewProps, { type: 'selectMultipleAnswers' }>,
    messages: enUiKitMessages,
  },
} satisfies Meta<typeof SelectMultipleAnswers>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
