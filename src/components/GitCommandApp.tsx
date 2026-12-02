import { useState } from 'react';
import { gitCommands, type GitCommand } from '../data/gitCommand';
import GitCommandCard from './GitCommandCard';
import SearchForm from './SearchForm';
import Filter from './Filter';
import NoResult from './NoResult';

type Category = GitCommand['category'];
export type FilterCategory = Category | 'all';

export default function GitCommandApp() {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState<FilterCategory>('all');
  const filteredCommands = gitCommands.filter(
    command => category === 'all' || command.category === category
  );

  const normalized = keyword.trim().toLowerCase();
  const searchedCommands = filteredCommands.filter(({ id, category, title, command, description }) => {
    const text = [
      id,
      category,
      title,
      command,
      description
    ].join(' ').toLowerCase();

    return text.includes(normalized);
  });
  console.log(keyword);
  return (
    <>
      <div className="command-filter">
        <SearchForm keyword={keyword} setKeyword={setKeyword} />
        <Filter category={category} setCategory={setCategory} />
      </div>
      <p className="number-text">全{searchedCommands.length}件</p>
      {
        searchedCommands.length !== 0 &&
        <section className="command-list">
          {searchedCommands.map(({ id, category, title, command, description }) => (
            <GitCommandCard
              key={id}
              category={category}
              title={title}
              command={command}
              description={description}
            />
          ))}
        </section>
      }
      {searchedCommands.length === 0 && <NoResult />}
    </>
  );
}
