type SearchFormProps = {
  keyword: string,
  setKeyword: (value: string) => void,
};

export default function SearchForm({ keyword, setKeyword }: SearchFormProps) {
  return (
    <div className="command-filter__search" role="search">
      <label htmlFor="command-search" className="visually-hidden">
        {' '}
        コマンドを検索{' '}
      </label>
      <input
        id="command-search"
        type="search"
        className="command-search"
        placeholder="コマンドを検索..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)} />
    </div>
  );
}
