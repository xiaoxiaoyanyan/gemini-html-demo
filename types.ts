
import React from 'react';

export enum ViewType {
  CHAT = 'CHAT',
  PROFILE = 'PROFILE',
  TRAINING = 'TRAINING',
  PRACTICE = 'PRACTICE',
  ANALYSIS = 'ANALYSIS'
}

export interface Message {
  id: string;
  sender: 'iris' | 'user';
  text: string;
  timestamp: string;
  action?: {
    label: string;
    target: ViewType;
  };
  // Added React import above to resolve the 'React' namespace error here
  customContent?: React.ReactNode;
}

export interface HistoryItem {
  id: string;
  title: string;
  date: string;
}