
import React from 'react';

interface TagPillProps {
  name: string;
}

const TagPill: React.FC<TagPillProps> = ({ name }) => {
  return (
    <span className="inline-block bg-primary/20 text-primary text-xs font-semibold px-2.5 py-1 rounded-full">
      {name}
    </span>
  );
};

export default TagPill;
