"use client";
import React from "react";
import { useModalContext } from '@/store/modal-store';

interface DownloadButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({ children, className = '', ...props }) => {
  const { openModal } = useModalContext();
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    openModal('download');
    if (props.onClick) props.onClick(e);
  };
  return (
    <button className={className} {...props} onClick={handleClick}>
      {children}
    </button>
  );
};

export default DownloadButton; 