import Command from './Command';
import type { GitCommand } from '../data/gitCommand';

// todo Omit
// note TypeScriptのユーティリティ型。既存の型から特定のプロパティだけを除外することができる。
// * 型名はパスカルケースにするのが一般的
type GitCommandCardProps = Omit<GitCommand, 'id'>;

export default function GitCommandCard({ category, title, description, command }: GitCommandCardProps) {
  return (
    <article className="card" data-category={category}>
      <header className="card__header">
        <h3>
          <span>{title}</span>
          <span>{category}</span>
        </h3>
      </header>
      <div className="card__body">
        <p>{description}</p>
        <Command command={command} />
      </div>
    </article>
  );
}
