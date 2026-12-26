'use client';

import { useEffect } from 'react';

interface RedirectProps {
  url: string | undefined;
}

export default function Redirect({ url = '/' }: RedirectProps) {
  useEffect(() => {
    window.location.href = url;
  }, [url]);

  return (
    <>
      <h3>正在將你重定向至：<a href={url}>{url}</a></h3>
      <h3>如果沒有成功，請<a href={url}>點此</a>跳轉</h3>
    </>
  );
}
