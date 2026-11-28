import type { Meta, StoryObj } from '@storybook/react-vite';

import type { ContentBlock_Text_Data, Question_SelectOneAnswer_Data } from '@svitlo/engine/runtime';

import { toQuestionProps, type QuestionViewProps } from '../../../../questionPresentation';
import { enUiKitMessages } from '../../../../testing/uiKitMessages.unit.fx';
import { SelectOneAnswer } from './SelectOneAnswer';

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
const response: Question_SelectOneAnswer_Data = {
  type: 'selectOneAnswer',
  id: '00000000-0000-4000-8000-000000000001',
  slug: 'oneStory',
  params: { assessmentMethod: 'retrieval', restrictions: [] },
  locale: {},
  content: {
    question: ordered(text('prompt', 'Which planet is closest to the Sun?')),
    answers: {
      correct: ordered(text('mercury', 'Mercury')),
      incorrect: ordered(text('earth', 'Earth')),
      distractors: ordered(text('mars', 'Mars')),
    },
    hint: ordered(text('hint', 'It is the innermost planet.')),
    explanation: ordered(text('explanation', 'Mercury is closest to the Sun.')),
  },
};

const meta = {
  title: 'Questions/Select one answer',
  component: SelectOneAnswer,
  tags: ['autodocs'],
  args: {
    response: toQuestionProps(response) as Extract<QuestionViewProps, { type: 'selectOneAnswer' }>,
    messages: enUiKitMessages,
  },
} satisfies Meta<typeof SelectOneAnswer>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
