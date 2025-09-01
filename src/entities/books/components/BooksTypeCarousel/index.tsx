'use client';
import React from 'react';
import {useRouter} from 'next/navigation';
import {Carousel, CarouselItem} from '@/uiKit';
import {Skeleton} from '@mui/material';
import {Routes} from '@/common/consts';
import {cardHeightWithPaddings, BookTypeCarouselItem} from './Item';
import {useScrollToCategory} from '../../hooks';
import {useBooksOverviewStoreStore} from '../../store';

type BooksTypeCarouselProps = {
  type?: number;
  setType?: (type: number) => void;
};
export const BooksTypeCarousel = (props: BooksTypeCarouselProps) => {
  const {type, setType} = props;
  const {push} = useRouter();
  const {containerRef} = useScrollToCategory(type);

  const {data: overview, loading} = useBooksOverviewStoreStore();

  if (loading) {
    return <BooksTypeCarouselSkeleton />;
  }

  if (!overview) {
    return null;
  }

  return (
    <Carousel gap="16px" ref={containerRef}>
      {overview.categories.map(item => (
        <CarouselItem key={item.id} id={`category-${item.id}`}>
          <BookTypeCarouselItem
            item={item}
            isActive={item.id === type}
            onClick={() => {
              if (setType) {
                setType(item.id);
                return;
              }
              push(Routes.BooksCategories({id: item.id.toString()}));
            }}
          />
        </CarouselItem>
      ))}
    </Carousel>
  );
};

const BooksTypeCarouselSkeleton = () => {
  return (
    <Carousel gap="16px">
      <CarouselItem>
        <Skeleton
          variant="rounded"
          width={220}
          height={cardHeightWithPaddings}
          style={baseSkeletonStyle}
        ></Skeleton>
      </CarouselItem>
      <CarouselItem>
        <Skeleton
          variant="rounded"
          width={220}
          height={cardHeightWithPaddings}
          style={baseSkeletonStyle}
        ></Skeleton>
      </CarouselItem>
    </Carousel>
  );
};
const baseSkeletonStyle = {borderRadius: '16px'};