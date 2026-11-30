type Props = {
  keyword: string;
};

export default function SearchForm({ keyword }: Props) {
  return (
    <div className="command-filter__search" role="search">
      <label htmlFor="command-search" className="visually-hidden">
        {' '}
        コマンドを検索{' '}
      </label>
      <input type="search" className="command-search" placeholder="コマンドを検索..." />
    </div>
  );
}
