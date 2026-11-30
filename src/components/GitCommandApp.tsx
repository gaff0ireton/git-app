import { useState } from 'react';
import { gitCommands } from '../data/gitCommand';
import GitCommandCard from './GitCommandCard';

export default function GitCommandApp() {
  const [keyword, setKeyWord] = useState('');
  return (
    <section className="command-list">
      {gitCommands.map((item) => (
        <GitCommandCard
          key={item.id}
          category={item.category}
          title={item.title}
          command={item.command}
          description={item.description}
        />
      ))}
    </section>
  );
}
