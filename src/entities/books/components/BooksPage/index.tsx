import React from 'react';
import {m3theme, Spacer, Text} from '@/uiKit';
import {BooksTypeCarousel} from '../BooksTypeCarousel';
import {BooksPageContent} from './Content';

export const BooksPage = () => {
  return (
    <>
      <div className="main">
        <Text variant="display" size="small">
          Lorem ipsum dolor sit amet.
        </Text>
        <Spacer size={8} />
        <Text variant="body" size="large" color={m3theme.schemes.light.secondary}>
          Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.
        </Text>
        <Spacer size={24} />
        <BooksTypeCarousel />
      </div>
      <BooksPageContent />
    </>
  );
};
