import webinarConfig from './webinar'
import { refundPolicyText } from './legal'
import PriceDisplay from '../components/common/PriceDisplay'

export const faq = [
  ['What is this PCOD & PCOS masterclass about?', 'Dr. Vaishnavi Jayawant explains PCOD and PCOS, with a focus on hormonal health, balanced nutrition and everyday habits. The live masterclass covers topics such as sleep, movement and stress management.'],
  ['When is the webinar, and how can I join?', <>The live webinar is on {webinarConfig.webinar.date}. Register through the online checkout and review the final total before paying. The registration fee is <PriceDisplay />. Joining instructions will be shared after successful registration and payment verification.</>],
  ['Who should attend this masterclass?', 'This masterclass is for women who want to learn more about PCOD, PCOS and hormonal health, including how nutrition and everyday habits relate to these topics.'],
  ['Do I need a confirmed PCOS or PCOD diagnosis to attend?', 'No. You can attend if you want to learn more about PCOS, PCOD or hormonal health. The session is educational and does not provide individual diagnoses.'],
  ['Do I need to follow a strict diet or give up my favourite foods?', 'No. The masterclass explores balanced nutrition using familiar Indian foods such as rice and roti. It focuses on habits you can maintain in everyday life.'],
  ['Will I receive a personalised diet plan?', 'No. This is a group masterclass covering general nutrition and lifestyle topics. A personalised diet plan requires an individual assessment.'],
  ['Can I continue my current medications?', 'Yes. Continue taking your medications as prescribed. If you have questions about your current treatment or are considering a change, speak with the healthcare professional who prescribed it.'],
  ['Will I be able to ask questions during the webinar?', 'Yes. The live Q&A is a chance to ask general questions about PCOS, nutrition and everyday lifestyle habits. Individual medical consultations are not included.'],
  ['Will I receive three free eBooks after registration?', 'Yes. After successful payment, you will receive three complimentary eBooks: Circle of Life, 5 Pillars of Good Health, and The Side Hustle Funnel — Wealth.'],
  ['What is the refund, recording and missed-session policy?', `This is a live webinar, and no recording will be provided. ${refundPolicyText}`],
].map(([question, answer]) => ({ question, answer }))
