import React from 'react';
import { Trash2 } from 'lucide-react';
import { requestDeleteProduct } from '../../lib/deleteProduct';

interface DeleteProductButtonProps {
  id: number;
  title: string;
  category?: string;
  imageUrl?: string | null;
}

export const DeleteProductButton: React.FC<DeleteProductButtonProps> = ({
  id,
  title,
  category,
  imageUrl,
}) => (
  <button
    type="button"
    onClick={() => requestDeleteProduct({ id, title, category, imageUrl })}
    className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-all"
    aria-label={`Delete ${title}`}
    title={`Delete ${title}`}
  >
    <Trash2 className="w-4 h-4" />
  </button>
);
