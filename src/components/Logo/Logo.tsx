'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import dark from '@/images/logo-dark.svg';
import white from '@/images/logo-white.svg';
import classes from './logo.module.css';

interface Props {
  height?: number;
  withLink?: boolean;
  style?: CSSProperties;
  onClick?: () => void;
}

export function Logo({ height, withLink = true, style, onClick }: Props) {
  const img = (
    <div className={classes['logo-container']}>
      <Image
        src={dark}
        alt={'DataHaven'}
        height={height}
        style={{
          height: 'auto',
          ...style,
        }}
        priority
        className={`${classes.logo} ${classes['logo-light']}`}
      />
      <Image
        src={white}
        alt={'DataHaven'}
        height={height}
        style={{
          height: 'auto',
          ...style,
        }}
        priority
        className={`${classes.logo} ${classes['logo-dark']}`}
      />
    </div>
  );

  if (!withLink) {
    return img;
  }

  return (
    <Link href={'/'} onClick={onClick}>
      {img}
    </Link>
  );
}
