'use client';
import React, {useEffect} from 'react';
import {Divider, Spacer, Text} from '@/uiKit';
import {BooksCarousel} from '../BooksCarousel';
import {useBooksOverviewStoreStore} from '../../store';

export const BooksPageContent = () => {
  useEffect(() => {
    const overviewState = useBooksOverviewStoreStore.getState();
    if (!overviewState.data) {
      overviewState.getData();
    }
  }, []);

  return (
    <>
      <Spacer size={8} />
      <Divider gap="16px" />
      <Spacer size={8} />

      <div className="main">
        <Text variant="headline" size="small">
          Популярное
        </Text>
        <Spacer size={24} />
        <BooksCarousel type="popular" />
      </div>

      <Spacer size={8} />
      <Divider gap="16px" />
      <Spacer size={8} />

      <div className="main">
        <Text variant="headline" size="small">
          Новинки
        </Text>
        <Spacer size={8} />
        <Text variant="body" size="large">
          Lorem ipsum dolor sit amet. Ut maxime reiciendisEos repudiandae vel sunt aperiam. Cum delectus officiis et
          iste aut pariatur vero et reprehenderit velit sit illo molestiae!
        </Text>
        <Spacer size={24} />
        <BooksCarousel type="new" />
      </div>
    </>
  );
};
