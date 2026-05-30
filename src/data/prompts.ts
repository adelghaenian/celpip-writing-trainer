import type { TaskType } from '../lib/storage';

export type Prompt = {
  id: string;
  taskType: TaskType;
  title: string;
  scenario?: string;
  bullets?: string[];
  question?: string;
  optionA?: string;
  optionB?: string;
  durationMin: number;
};

export const TASK1_DURATION_MIN = 27;
export const TASK2_DURATION_MIN = 26;

export const PROMPTS: Prompt[] = [
  {
    id: 't1-credit-card',
    taskType: 'task1',
    title: 'Writing an Email',
    scenario:
      'You had applied for a new credit card as your old one got stolen a few weeks ago. However, you have still not received your card, and it is causing you a lot of problems. Write an email to the bank manager.',
    bullets: [
      'Introduce yourself and explain your situation to the bank manager',
      'Mention the problems you have been facing without the card',
      'Request him to promptly issue and send you the card',
    ],
    durationMin: TASK1_DURATION_MIN,
  },
  {
    id: 't1-landlord-leak',
    taskType: 'task1',
    title: 'Writing an Email',
    scenario:
      'There is a serious water leak in the ceiling of the apartment you rent. You have reported it twice by phone but no one has come. Write an email to your landlord.',
    bullets: [
      'Describe the leak and when it started',
      'Explain how it is affecting your daily life and belongings',
      'Ask the landlord to send a repair person within 48 hours',
    ],
    durationMin: TASK1_DURATION_MIN,
  },
  {
    id: 't1-leave-request',
    taskType: 'task1',
    title: 'Writing an Email',
    scenario:
      'A close relative overseas is seriously ill and you need to travel to visit them. You will be away from work for two weeks. Write an email to your direct manager.',
    bullets: [
      'Explain the family situation briefly and politely',
      'Specify the dates you will be away',
      'Propose how your work will be covered while you are gone',
    ],
    durationMin: TASK1_DURATION_MIN,
  },
  {
    id: 't1-refund',
    taskType: 'task1',
    title: 'Writing an Email',
    scenario:
      'You bought an expensive electronic device from an online store last week. It arrived damaged and does not turn on. Write an email to the store’s customer service team.',
    bullets: [
      'Identify your order and what you bought',
      'Describe the damage and the problem',
      'Ask for a full refund and explain how you want the item returned',
    ],
    durationMin: TASK1_DURATION_MIN,
  },
  {
    id: 't1-job-referral',
    taskType: 'task1',
    title: 'Writing an Email',
    scenario:
      'A former colleague has just opened a position you are very interested in. Write an email to them asking for a referral.',
    bullets: [
      'Remind them of your previous working relationship',
      'Explain why you are a strong fit for the role',
      'Ask politely if they would refer you and offer to share your resume',
    ],
    durationMin: TASK1_DURATION_MIN,
  },
  {
    id: 't1-noisy-neighbor',
    taskType: 'task1',
    title: 'Writing an Email',
    scenario:
      'Your upstairs neighbor has been playing loud music late at night for the past two weeks. Write a polite email to your neighbor.',
    bullets: [
      'Introduce yourself and the unit you live in',
      'Describe the noise problem and when it happens',
      'Suggest a reasonable solution you can both agree on',
    ],
    durationMin: TASK1_DURATION_MIN,
  },
  {
    id: 't1-gym-cancellation',
    taskType: 'task1',
    title: 'Writing an Email',
    scenario:
      'You signed up for a one-year gym membership three months ago. You are moving to another city and need to cancel. Write an email to the gym’s membership office.',
    bullets: [
      'State your membership details and the reason for cancellation',
      'Mention the move date and your last day at the gym',
      'Ask about any cancellation fees and the steps to finalize it',
    ],
    durationMin: TASK1_DURATION_MIN,
  },
  {
    id: 't1-lost-luggage',
    taskType: 'task1',
    title: 'Writing an Email',
    scenario:
      'On a recent flight your checked luggage did not arrive at the destination. You filed a report at the airport but have not heard anything back. Write an email to the airline.',
    bullets: [
      'Provide your flight and report reference details',
      'Describe what was in the luggage and why it matters',
      'Request an update and clear next steps',
    ],
    durationMin: TASK1_DURATION_MIN,
  },

  {
    id: 't2-remote-work',
    taskType: 'task2',
    title: 'Responding to Survey Questions',
    question:
      'Your city is debating whether companies should be allowed to require employees to work fully in-office. Which option do you think is better and why?',
    optionA: 'Companies should be free to require fully in-office work.',
    optionB: 'Companies should be required to offer a remote or hybrid option.',
    durationMin: TASK2_DURATION_MIN,
  },
  {
    id: 't2-public-transport',
    taskType: 'task2',
    title: 'Responding to Survey Questions',
    question:
      'Your city is planning to invest in transportation. Which option do you think is more important?',
    optionA: 'Improve and expand public transit (buses and trains).',
    optionB: 'Build more roads and parking for private vehicles.',
    durationMin: TASK2_DURATION_MIN,
  },
  {
    id: 't2-school-uniforms',
    taskType: 'task2',
    title: 'Responding to Survey Questions',
    question:
      'A local school board is deciding whether students should be required to wear uniforms. Which option do you support?',
    optionA: 'Require all students to wear uniforms.',
    optionB: 'Let students wear their own clothes.',
    durationMin: TASK2_DURATION_MIN,
  },
  {
    id: 't2-screen-time',
    taskType: 'task2',
    title: 'Responding to Survey Questions',
    question:
      'Parents are debating how to manage children’s screen time. Which approach do you think is better?',
    optionA: 'Set strict daily limits on screen time.',
    optionB: 'Let children decide as long as schoolwork is done.',
    durationMin: TASK2_DURATION_MIN,
  },
  {
    id: 't2-grocery-bags',
    taskType: 'task2',
    title: 'Responding to Survey Questions',
    question:
      'Your city is reviewing its plastic bag policy. Which option do you support?',
    optionA: 'Ban single-use plastic bags completely.',
    optionB: 'Charge a small fee per bag instead of banning.',
    durationMin: TASK2_DURATION_MIN,
  },
  {
    id: 't2-online-classes',
    taskType: 'task2',
    title: 'Responding to Survey Questions',
    question:
      'A university is deciding how to deliver most of its courses. Which option do you think is better?',
    optionA: 'Most classes should be online for flexibility.',
    optionB: 'Most classes should be in person for engagement.',
    durationMin: TASK2_DURATION_MIN,
  },
  {
    id: 't2-fast-food-tax',
    taskType: 'task2',
    title: 'Responding to Survey Questions',
    question:
      'The government is considering an extra tax on fast food to fund health programs. Which option do you support?',
    optionA: 'Add an extra tax on fast food.',
    optionB: 'Do not tax fast food and use other funding.',
    durationMin: TASK2_DURATION_MIN,
  },
  {
    id: 't2-volunteer-hours',
    taskType: 'task2',
    title: 'Responding to Survey Questions',
    question:
      'A high school is considering whether to make volunteer work mandatory to graduate. Which option do you support?',
    optionA: 'Require a minimum number of volunteer hours to graduate.',
    optionB: 'Keep volunteering completely optional.',
    durationMin: TASK2_DURATION_MIN,
  },
];

export function getPrompt(id: string): Prompt | undefined {
  return PROMPTS.find((p) => p.id === id);
}

export function promptsForTask(taskType: TaskType): Prompt[] {
  return PROMPTS.filter((p) => p.taskType === taskType);
}
