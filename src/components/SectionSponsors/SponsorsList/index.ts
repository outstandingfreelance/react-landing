export * from './SponsorsList';

import  ReactNode from 'react';

interface ISponsorsListProps {
  children: ReactNode;
}


interface IListItemProps {
  imageSrc: string;
  imageAlt: string;
  className?: string;
}

export type { ISponsorsListProps, IListItemProps };