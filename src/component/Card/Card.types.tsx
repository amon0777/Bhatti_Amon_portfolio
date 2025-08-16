// src/components/Card/Card.types.tsx

import { ReactNode } from 'react';

export interface CardProps {
  imageUrl: string;
  imageAlt: string;
  title: string;
  description: string;
  disabled?: boolean;
  children?: ReactNode; // Add this line to accept nested content
}