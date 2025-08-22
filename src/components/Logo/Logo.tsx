'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import dark from '@/images/logo-dark.svg';
import white from '@/images/logo-white.svg';
import classes from './logo.module.css';

interface Props {
  width?: number | string;
  height?: number;
  withLink?: boolean;
  style?: CSSProperties;
  onClick?: () => void;
}

export function Logo({
  width = 140,
  height,
  withLink = true,
  style,
  onClick,
}: Props) {
  const img = (
    <div className={classes['logo-container']}>
      <Image
        src={dark}
        alt={'DataHaven'}
        width={typeof width === 'number' ? width : 400}
        height={height}
        style={{
          width: typeof width === 'string' ? width : undefined,
          height: 'auto',
          ...style,
        }}
        priority
        className={`${classes.logo} ${classes['logo-light']}`}
      />
      <Image
        src={white}
        alt={'DataHaven'}
        width={typeof width === 'number' ? width : 400}
        height={height}
        style={{
          width: typeof width === 'string' ? width : undefined,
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
